import {
  DashboardSquare01Icon,
  CellsIcon,
  CreditCardIcon,
  BubbleChatUserIcon,
  CallIcon,
  Ticket01Icon,
  Tag01Icon,
  Task01Icon,
  UserMultiple02Icon,
  PackageIcon,
  ShoppingCart01Icon,
  Globe02Icon,
  TransactionIcon,
  PackageMovingIcon,
  Setup02Icon,
  UserCircle02Icon,
  CustomerSupportIcon,
  TaskAdd01Icon,
  NewsIcon,
  QuoteDownSquareIcon,
  Comment02Icon,
  Payment01Icon,
  LicenseDraftIcon,
  DocumentValidationIcon,
  Invoice03Icon,
  MoneySend01Icon,
  DashboardSquareAddIcon,
  UserMultipleIcon,
  AnalyticsUpIcon,
  Note01Icon,
  RegisterIcon,
  Megaphone01Icon,
  Briefcase03Icon,
  WebDesign02Icon,
  AlertSquareIcon,
  TabletPenIcon,
  Book02Icon,
  MoneyBag02Icon,
  Image01Icon,
} from '@hugeicons-pro/core-stroke-standard'

const ICON_MAP = {
  DashboardSquare01Icon,
  CellsIcon,
  CreditCardIcon,
  BubbleChatUserIcon,
  CallIcon,
  Ticket01Icon,
  Tag01Icon,
  Task01Icon,
  UserMultiple02Icon,
  PackageIcon,
  ShoppingCart01Icon,
  Globe02Icon,
  TransactionIcon,
  PackageMovingIcon,
  Setup02Icon,
  UserCircle02Icon,
  CustomerSupportIcon,
  TaskAdd01Icon,
  NewsIcon,
  QuoteDownSquareIcon,
  Comment02Icon,
  Payment01Icon,
  LicenseDraftIcon,
  DocumentValidationIcon,
  Invoice03Icon,
  MoneySend01Icon,
  DashboardSquareAddIcon,
  UserMultipleIcon,
  AnalyticsUpIcon,
  Note01Icon,
  RegisterIcon,
  Megaphone01Icon,
  Briefcase03Icon,
  WebDesign02Icon,
  AlertSquareIcon,
  TabletPenIcon,
  Book02Icon,
  MoneyBag02Icon,
  Image01Icon,
} as const

export type IconName = keyof typeof ICON_MAP

export function resolveHugeIcon(iconName: string): any {
  if (typeof iconName !== 'string') {
    return iconName
  }

  if (!iconName) {
    return null
  }

  return ICON_MAP[iconName as IconName] || null
}

export function resolveHugeIconTyped(iconName: IconName): any {
  return ICON_MAP[iconName]
}

export function getAvailableIcons(): string[] {
  return Object.keys(ICON_MAP)
}

export function hasIcon(iconName: string): boolean {
  return iconName in ICON_MAP
}

export { ICON_MAP }

export default resolveHugeIcon
