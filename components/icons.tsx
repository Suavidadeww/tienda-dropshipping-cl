import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Info,
  Instagram,
  Loader2,
  Mail,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  X,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

/**
 * Camada única de ícones.
 *
 * Todos os ícones do projeto saem daqui com o mesmo traço (1.5px) e tamanho
 * base (20px). Nenhum componente importa `lucide-react` diretamente — assim é
 * possível trocar a biblioteca inteira editando este arquivo.
 */
function withBaseStroke(Icon: LucideIcon) {
  const Wrapped = (props: LucideProps) => (
    <Icon size={20} strokeWidth={1.5} aria-hidden="true" {...props} />
  );
  return Wrapped;
}

export const IconAlertCircle = withBaseStroke(AlertCircle);
export const IconArrowLeft = withBaseStroke(ArrowLeft);
export const IconArrowRight = withBaseStroke(ArrowRight);
export const IconArrowUpRight = withBaseStroke(ArrowUpRight);
export const IconCheck = withBaseStroke(Check);
export const IconChevronDown = withBaseStroke(ChevronDown);
export const IconChevronLeft = withBaseStroke(ChevronLeft);
export const IconChevronRight = withBaseStroke(ChevronRight);
export const IconChevronsLeft = withBaseStroke(ChevronsLeft);
export const IconChevronsRight = withBaseStroke(ChevronsRight);
export const IconInfo = withBaseStroke(Info);
export const IconInstagram = withBaseStroke(Instagram);
export const IconLoader = withBaseStroke(Loader2);
export const IconMail = withBaseStroke(Mail);
export const IconMenu = withBaseStroke(Menu);
export const IconMinus = withBaseStroke(Minus);
export const IconPlus = withBaseStroke(Plus);
export const IconSearch = withBaseStroke(Search);
export const IconShoppingBag = withBaseStroke(ShoppingBag);
export const IconStar = withBaseStroke(Star);
export const IconTrash = withBaseStroke(Trash2);
export const IconClose = withBaseStroke(X);
