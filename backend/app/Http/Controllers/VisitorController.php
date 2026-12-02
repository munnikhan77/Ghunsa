<?php

namespace App\Http\Controllers;

use App\Models\PageView;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class VisitorController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'path' => 'required|string|max:500',
            'title' => 'nullable|string|max:255',
            'referrer' => 'nullable|string|max:500',
            'visitor_id' => 'required|string|max:80',
        ]);

        $path = $this->normalizePath($data['path']);
        $visitorHash = hash('sha256', $data['visitor_id']);

        $duplicate = PageView::query()
            ->where('visitor_hash', $visitorHash)
            ->where('path', $path)
            ->where('created_at', '>=', now()->subSeconds(30))
            ->exists();

        if (!$duplicate) {
            PageView::create([
                'visitor_hash' => $visitorHash,
                'path' => $path,
                'title' => $data['title'] ?? null,
                'referrer' => $this->normalizeReferrer($data['referrer'] ?? null),
            ]);
        }

        return response()->json(['ok' => true]);
    }

    public function index(Request $request)
    {
        $today = Carbon::today();
        $weekStart = Carbon::now()->startOfWeek();
        $monthStart = Carbon::now()->startOfMonth();

        $summary = [
            'today' => $this->countsSince($today),
            'week' => $this->countsSince($weekStart),
            'month' => $this->countsSince($monthStart),
            'total' => $this->countsSince(null),
        ];

        $perPage = (int) $request->get('per_page', $request->get('rowsPerPage', 10));
        $perPage = max(1, min($perPage, 100));
        $page = max(1, (int) $request->get('page', 1));

        $records = PageView::query()
            ->latest('id')
            ->paginate($perPage, ['*'], 'page', $page);

        $firstItem = $records->firstItem() ?? 0;

        $records->getCollection()->transform(function (PageView $view, int $index) use ($firstItem) {
            return [
                'id' => $view->id,
                'sn' => $firstItem + $index,
                'page' => $view->title ?: $view->path,
                'path' => $view->path,
                'visited_at' => optional($view->created_at)->format('Y-m-d H:i'),
            ];
        });

        return response()->json([
            'summary' => $summary,
            'records' => $records,
        ]);
    }

    private function countsSince(?Carbon $from): array
    {
        $query = PageView::query();

        if ($from) {
            $query->where('created_at', '>=', $from);
        }

        return [
            'visitors' => (int) (clone $query)
                ->selectRaw('COUNT(DISTINCT visitor_hash) as aggregate')
                ->value('aggregate'),
            'page_views' => (clone $query)->count(),
        ];
    }

    private function normalizePath(string $path): string
    {
        $parsed = parse_url($path);
        $value = $parsed['path'] ?? $path;
        $value = '/' . ltrim($value, '/');

        return substr($value, 0, 500);
    }

    private function normalizeReferrer(?string $referrer): ?string
    {
        if (!$referrer) {
            return null;
        }

        $host = parse_url($referrer, PHP_URL_HOST);

        return $host ? substr($host, 0, 500) : substr($referrer, 0, 500);
    }
}
