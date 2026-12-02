<?php

namespace App\Support;

class SimpleXlsx
{
    public static function make(string $sheetName, array $headers, array $rows): string
    {
        $sheetName = mb_substr(str_replace(['\\', '/', '*', '?', ':', '[', ']'], '', $sheetName), 0, 31) ?: 'Sheet1';

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<?mso-application progid="Excel.Sheet"?>';
        $xml .= '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">';
        $xml .= '<Styles><Style ss:ID="Header"><Font ss:Bold="1"/></Style></Styles>';
        $xml .= '<Worksheet ss:Name="' . self::escape($sheetName) . '"><Table>';
        $xml .= self::row($headers, true);

        foreach ($rows as $row) {
            $xml .= self::row($row, false);
        }

        $xml .= '</Table></Worksheet></Workbook>';

        return $xml;
    }

    private static function row(array $values, bool $header): string
    {
        $xml = '<Row>';

        foreach (array_values($values) as $value) {
            $style = $header ? ' ss:StyleID="Header"' : '';
            $xml .= '<Cell' . $style . '><Data ss:Type="String">' . self::escape((string) $value) . '</Data></Cell>';
        }

        return $xml . '</Row>';
    }

    private static function escape(string $value): string
    {
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $value) ?? $value;

        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
