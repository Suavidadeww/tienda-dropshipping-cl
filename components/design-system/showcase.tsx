"use client";

import { useState, type ReactNode } from 'react';

import {
  IconArrowRight,
  IconCheck,
  IconMail,
  IconSearch,
  IconShoppingBag,
  IconTrash,
} from '@/components/icons';
import { Accordion } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Chip } from '@/components/ui/chip';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Drawer } from '@/components/ui/drawer';
import { EmptyState } from '@/components/ui/empty-state';
import { ErrorState } from '@/components/ui/error-state';
import { Input } from '@/components/ui/input';
import { Pagination } from '@/components/ui/pagination';
import { PriceTag } from '@/components/ui/price';
import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { RadioGroup } from '@/components/ui/radio-group';
import { Rating } from '@/components/ui/rating';
import { Select } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/toast';
import { Tooltip } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/* Auxiliares de layout da vitrine                                            */
/* -------------------------------------------------------------------------- */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-edge py-10">
      <h2 className="font-display text-xl font-semibold tracking-tight text-content">{title}</h2>
      {description ? (
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-content-muted">{description}</p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-wrap items-center gap-3', className)}>{children}</div>;
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 font-display text-[11px] font-medium uppercase tracking-[0.15em] text-content-muted">
      {children}
    </p>
  );
}

function Stack({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col gap-4', className)}>{children}</div>;
}

/* -------------------------------------------------------------------------- */
/* Vitrine                                                                    */
/* -------------------------------------------------------------------------- */

export function DesignSystemShowcase() {
  return (
    <div className="mt-8">
      <Section
        title="1 · Cores e superfícies"
        description="As 8 cores da paleta. Nenhuma outra cor pode entrar sem autorização. Os tokens semânticos (base, content, edge…) trocam de valor conforme a superfície."
      >
        <ColorTokens />
        <Surfaces />
      </Section>

      <Section
        title="2 · Tipografia e escala"
        description="Space Grotesk em títulos, Inter em texto. Escala de 4px: 4, 8, 12, 16, 24, 32, 48, 72, 88."
      >
        <TypographyScale />
      </Section>

      <Section
        title="3 · Button"
        description="Quatro variantes e quatro tamanhos. Hover e foco aparecem na interação; disabled e loading são visíveis por padrão."
      >
        <ButtonShowcase />
      </Section>

      <Section
        title="4 · Badge, Chip e Card">
        <BadgeShowcase />
        <ChipShowcase />
        <CardShowcase />
      </Section>

      <Section
        title="5 · Campos de texto"
        description="Input, Textarea e Select com default, focus, disabled e error. A paleta não tem cor de erro: o estado é comunicado por borda reforçada, ícone e peso do texto.">
        <FieldShowcase />
      </Section>

      <Section
        title="6 · Seleção"
        description="Checkbox, RadioGroup e Switch sobre primitives do Radix (teclado, leitores de tela e mobile nativo).">
        <SelectionShowcase />
      </Section>

      <Section
        title="7 · Overlays"
        description="Dialog, Drawer e Tooltip. Foco preso dentro do diálogo, Esc fecha, clique fora fecha, foco volta ao gatilho.">
        <OverlayShowcase />
      </Section>

      <Section
        title="8 · Tabs e Accordion">
        <TabsAccordionShowcase />
      </Section>

      <Section
        title="9 · Toast"
        description="Fila de notificações com swipe para fechar. As variantes se distinguem pelo ícone, não por cor.">
        <ToastShowcase />
      </Section>

      <Section
        title="10 · Navegação">
        <NavigationShowcase />
      </Section>

      <Section
        title="11 · Preço, quantidade e avaliação"
        description="PriceTag só mostra o preço anterior quando o desconto é real. Rating só renderiza quando há avaliações reais — com count zero ele não existe.">
        <CommerceShowcase />
      </Section>

      <Section
        title="12 · Feedback"
        description="Skeleton com shimmer, EmptyState e ErrorState. Todas as telas da loja precisam dos três estados.">
        <FeedbackShowcase />
      </Section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function ColorTokens() {
  const tokens = [
    { name: 'ink', hex: '#0A0A0A', text: 'text-paper' },
    { name: 'paper', hex: '#FFFFFF', text: 'text-ink' },
    { name: 'neon', hex: '#39FF14', text: 'text-ink' },
    { name: 'neon hover', hex: '#2EDB10', text: 'text-ink' },
    { name: 'line light', hex: '#E5E5E5', text: 'text-ink' },
    { name: 'line dark', hex: '#262626', text: 'text-paper' },
    { name: 'muted', hex: '#737373', text: 'text-paper' },
    { name: 'surface light', hex: '#F5F5F5', text: 'text-ink' },
    { name: 'surface dark', hex: '#141414', text: 'text-paper' },
  ];

  return (
    <>
      <Label>Paleta base</Label>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {tokens.map((token) => (
          <div key={token.name} className="overflow-hidden rounded-control border border-edge">
            <div
              className="h-16 w-full"
              style={{ backgroundColor: token.hex }}
              aria-hidden="true"
            />
            <div className="bg-base px-2.5 py-2">
              <p className="font-display text-[11px] font-medium text-content">{token.name}</p>
              <p className="text-[10px] tabular-nums text-content-muted">{token.hex}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Surfaces() {
  return (
    <div className="mt-8">
      <Label>Superfícies — a mesma marcação nos dois contextos</Label>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="surface-light rounded-card border border-edge bg-base p-5">
          <p className="eyebrow">.surface-light</p>
          <p className="mt-2 font-display text-base font-medium text-content">Texto principal</p>
          <p className="mt-1 text-sm text-content-muted">Texto secundário</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm">Primario</Button>
            <Button size="sm" variant="secondary">Secundario</Button>
            <Button size="sm" variant="outline">Outline</Button>
          </div>
        </div>

        <div className="surface-dark rounded-card border border-edge bg-base p-5">
          <p className="eyebrow">.surface-dark</p>
          <p className="mt-2 font-display text-base font-medium text-content">Texto principal</p>
          <p className="mt-1 text-sm text-content-muted">Texto secundário</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm">Primario</Button>
            <Button size="sm" variant="secondary">Secundario</Button>
            <Button size="sm" variant="outline">Outline</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TypographyScale() {
  const rows = [
    { label: 'Display XL · 56/60', className: 'font-display text-4xl sm:text-5xl lg:text-6xl', text: 'Detalles que definen' },
    { label: 'Display L · 32/38', className: 'font-display text-2xl sm:text-3xl', text: 'Explora por categoría' },
    { label: 'Heading · 20/26', className: 'font-display text-lg font-semibold', text: 'Nuestra promesa' },
    { label: 'Body · 16/26', className: 'text-base leading-relaxed', text: 'Precios en pesos chilenos con IVA incluido.' },
    { label: 'Body S · 14/22', className: 'text-sm leading-relaxed', text: 'Sin contadores ni urgencias inventadas.' },
    { label: 'Caption · 12/18', className: 'text-xs leading-relaxed', text: 'CLP · IVA incluido' },
  ];

  return (
    <Stack>
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-1 border-b border-edge pb-3">
          <span className="font-display text-[10px] uppercase tracking-[0.18em] text-content-muted">
            {row.label}
          </span>
          <p className={cn('text-content', row.className)}>{row.text}</p>
        </div>
      ))}
    </Stack>
  );
}

function ButtonShowcase() {
  return (
    <Stack>
      <div>
        <Label>Variantes</Label>
        <Row>
          <Button>Primario</Button>
          <Button variant="secondary">Secundario</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </Row>
      </div>

      <div>
        <Label>Tamanhos</Label>
        <Row>
          <Button size="sm">Pequeno</Button>
          <Button size="md">Médio</Button>
          <Button size="lg">Grande</Button>
          <Button size="icon" aria-label="Adicionar ao carrinho">
            <IconShoppingBag className="h-4 w-4" />
          </Button>
        </Row>
      </div>

      <div>
        <Label>Estados</Label>
        <Row>
          <Button disabled>Desabilitado</Button>
          <Button loading>Salvando</Button>
          <Button loading loadingText="Aguarde…">
            Confirmar
          </Button>
          <Button leftIcon={<IconMail className="h-4 w-4" />}>Com ícone</Button>
          <Button rightIcon={<IconArrowRight className="h-4 w-4" />}>Continuar</Button>
        </Row>
      </div>

      <p className="max-w-3xl text-xs leading-relaxed text-content-muted">
        Hover e foco se ativam na interação. O foco usa anel neon com contorno preto
        (2px neon + 4px preto), garantindo ≥ 3:1 em superfície clara e escura.
      </p>
    </Stack>
  );
}

function BadgeShowcase() {
  return (
    <div>
      <Label>Badge</Label>
      <Row>
        <Badge>Neon</Badge>
        <Badge variant="dark">Escuro</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="muted">Neutro</Badge>
        <Badge size="sm" variant="outline">
          Pequeno
        </Badge>
      </Row>
    </div>
  );
}

function ChipShowcase() {
  const [selected, setSelected] = useState('relojes');
  const [filters, setFilters] = useState<string[]>(['relojes', 'cuero']);

  return (
    <div className="mt-8">
      <Label>Chip</Label>
      <Row>
        <Chip selected={selected === 'relojes'} onClick={() => setSelected('relojes')}>
          Relojes
        </Chip>
        <Chip selected={selected === 'pulseras'} onClick={() => setSelected('pulseras')}>
          Pulseras
        </Chip>
        <Chip>Billeteras</Chip>
        <Chip disabled>Agotado</Chip>
      </Row>

      <Row className="mt-3">
        {filters.map((filter) => (
          <Chip
            key={filter}
            onRemove={() => setFilters((previous) => previous.filter((item) => item !== filter))}
          >
            {filter}
          </Chip>
        ))}
        {filters.length === 0 ? (
          <p className="text-xs text-content-muted">Sin filtros activos.</p>
        ) : null}
      </Row>
    </div>
  );
}

function CardShowcase() {
  return (
    <div className="mt-8">
      <Label>Card</Label>
      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Card padrão</CardTitle>
            <CardDescription>Borda 1px, raio 16px, sem sombra.</CardDescription>
          </CardHeader>
          <CardContent className="mt-3">
            Usado para agrupar conteúdo estático: resumo do pedido, endereço, política.
          </CardContent>
        </Card>

        <Card interactive>
          <CardHeader>
            <CardTitle>Card interativo</CardTitle>
            <CardDescription>Hover sobe 2px e troca a borda.</CardDescription>
          </CardHeader>
          <CardContent className="mt-3">
            Usado para cards clicáveis. Nunca para conteúdo sem ação.
          </CardContent>
          <CardFooter>
            <Button size="sm" variant="ghost" rightIcon={<IconArrowRight className="h-4 w-4" />}>
              Ver detalle
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

function FieldShowcase() {
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [region, setRegion] = useState<string | undefined>(undefined);

  const emailError = email.length > 0 && !email.includes('@') ? 'Ingresa un correo válido.' : undefined;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Stack>
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.cl"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
          hint={emailError ? undefined : 'Nunca compartimos tu correo.'}
          leftIcon={<IconMail className="h-4 w-4" />}
          autoComplete="email"
        />

        <Input
          label="Con error"
          defaultValue="no-es-un-correo"
          error="Ingresa un correo válido, por ejemplo nombre@correo.cl."
        />

        <Input label="Desabilitado" placeholder="No disponible" disabled />
      </Stack>

      <Stack>
        <Select
          label="Región"
          placeholder="Selecciona tu región"
          value={region}
          onValueChange={setRegion}
          options={
            [
              { value: 'rm', label: 'Región Metropolitana' },
              { value: 'v', label: 'Región de Valparaíso' },
              { value: 'b', label: 'Región del Biobío' },
              { value: 'an', label: 'Región de Antofagasta' },
            ]
          }
          hint="Usado para calcular el despacho."
        />

        <Textarea
          label="Notas del pedido"
          placeholder="Instrucciones para el reparto (opcional)"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          hint={`${notes.length}/280 caracteres`}
          maxLength={280}
        />
      </Stack>
    </div>
  );
}

function SelectionShowcase() {
  const [terms, setTerms] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [shipping, setShipping] = useState('standard');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Stack>
        <Checkbox
          checked={terms}
          onCheckedChange={setTerms}
          label="Acepto los términos y condiciones"
          description="Requerido para completar la compra."
          required
        />
        <Checkbox
          checked={marketing}
          onCheckedChange={setMarketing}
          label="Recibir novedades por correo"
          description="Opcional. Puedes cancelar cuando quieras."
        />
        <Checkbox checked={false} label="Desabilitado" disabled />
        <Checkbox
          checked={false}
          label="Con error"
          error="Debes aceptar los términos para continuar."
        />
      </Stack>

      <RadioGroup
        label="Tipo de despacho"
        value={shipping}
        onValueChange={setShipping}
        options={
            [
              { value: 'standard', label: 'Estándar', description: '3 a 5 días hábiles' },
              { value: 'express', label: 'Express', description: '24 a 48 horas' },
              { value: 'pickup', label: 'Retiro en tienda', description: 'Sin costo' },
            ]
          }
      />

      <Stack>
        <Switch
          checked={notifications}
          onCheckedChange={setNotifications}
          label="Notificaciones de pedido"
          description="Te avisamos cuando tu pedido cambia de estado."
        />
        <Switch checked={false} label="Desabilitado" disabled />
      </Stack>
    </div>
  );
}

function OverlayShowcase() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Stack>
      <Row>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Abrir modal</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Eliminar dirección</DialogTitle>
              <DialogDescription>
                Esta acción no se puede deshacer. Los pedidos ya realizados no se ven afectados.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 rounded-control border border-edge bg-subtle p-4 text-sm text-content-muted">
              Av. Providencia 1234, Depto. 5B · Providencia · RM
            </div>

            <DialogFooter>
              <Button variant="ghost">Cancelar</Button>
              <Button variant="secondary" leftIcon={<IconTrash className="h-4 w-4" />}>
                Eliminar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button variant="outline" onClick={() => setDrawerOpen(true)}>
          Abrir drawer
        </Button>

        <Tooltip content="Agrega este producto a tu carrito">
          <Button variant="ghost" size="icon" aria-label="Ayuda">
            <IconShoppingBag className="h-4 w-4" />
          </Button>
        </Tooltip>
      </Row>

      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Tu carrito"
        description="2 productos"
        footer={
            <>
              <Button variant="outline">Seguir comprando</Button>
              <Button>Finalizar compra</Button>
            </>
          }
      >
        <div className="flex flex-col gap-3">
          {[
            { name: 'Reloj clásico acero', price: 24990 },
            { name: 'Billetera compacta cuero', price: 12990 },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 rounded-control border border-edge p-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 shrink-0 rounded-control bg-subtle" aria-hidden="true" />
                <p className="text-sm font-medium text-content">{item.name}</p>
              </div>
              <PriceTag price={item.price} size="sm" />
            </div>
          ))}
        </div>
      </Drawer>
    </Stack>
  );
}

function TabsAccordionShowcase() {
  return (
    <Stack>
      <Tabs defaultValue="detail">
        <TabsList>
          <TabsTrigger value="detail">Detalle</TabsTrigger>
          <TabsTrigger value="shipping">Despacho</TabsTrigger>
          <TabsTrigger value="care">Cuidados</TabsTrigger>
        </TabsList>

        <TabsContent value="detail">
          Medidas, materiales y origen del producto. Texto real, sem afirmações inventadas.
        </TabsContent>
        <TabsContent value="shipping">
          Opciones de despacho para tu región e os prazos reais informados pela operação.
        </TabsContent>
        <TabsContent value="care">
          Instruções de limpeza e conservação.
        </TabsContent>
      </Tabs>

      <Accordion
        defaultValue="a"
        items={
            [
              {
                value: 'a',
                trigger: '¿Cómo se calcula el despacho?',
                children:
                  'El costo se calcula por región y peso, y se muestra en el checkout antes de pagar.',
              },
              {
                value: 'b',
                trigger: '¿Puedo devolver un producto?',
                children:
                  'Sí. El plazo y las condiciones aparecen en la política de cambios de la tienda.',
              },
              {
                value: 'c',
                trigger: '¿Los precios incluyen IVA?',
                children:
                  'Sí. Todos los precios de la tienda están en CLP e incluyen el IVA de 19%.',
              },
            ]
          }
      />
    </Stack>
  );
}

function ToastShowcase() {
  const { toast } = useToast();

  return (
    <Row>
      <Button variant="outline" onClick={() => toast({ title: 'Producto agregado al carrito', variant: 'success' })}>
        Toast de éxito
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'No pudimos procesar el pago',
            description: 'Inténtalo nuevamente en unos minutos.',
            variant: 'error',
          })
        }
      >
        Toast de error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Guardamos tu dirección',
            description: 'Ya está disponible en el checkout.',
          })
        }
      >
        Toast neutro
      </Button>
    </Row>
  );
}

function NavigationShowcase() {
  const [page, setPage] = useState(4);

  return (
    <Stack>
      <div>
        <Label>Breadcrumb</Label>
        <Breadcrumb
          items={
              [
                { label: 'Inicio', href: '/' },
                { label: 'Catálogo', href: '/catalogo' },
                { label: 'Relojes de hombre' },
              ]
            }
        />
      </div>

      <div>
        <Label>Pagination · página {page} de 20</Label>
        <Pagination page={page} totalPages={20} onPageChange={setPage} />
      </div>
    </Stack>
  );
}

function CommerceShowcase() {
  const [quantity, setQuantity] = useState(2);

  return (
    <Stack>
      <div>
        <Label>PriceTag — com e sem desconto real</Label>
        <Row className="items-end gap-8">
          <PriceTag price={24990} compareAtPrice={32990} size="lg" />
          <PriceTag price={18990} size="lg" />
          <PriceTag price={9990} compareAtPrice={9990} size="md" />
          <p className="max-w-xs text-xs leading-relaxed text-content-muted">
            O terceiro tem preço anterior igual ao atual — nenhum desconto é exibido.
          </p>
        </Row>
      </div>

      <div>
        <Label>QuantityStepper</Label>
        <Row>
          <QuantityStepper value={quantity} onChange={setQuantity} label="Cantidad" />
          <QuantityStepper value={1} onChange={() => undefined} label="Cantidad mínima" min={1} />
          <QuantityStepper
            value={99}
            onChange={() => undefined}
            label="Cantidad máxima"
            max={99}
          />
        </Row>
      </div>

      <div>
        <Label>Rating — somente leitura, dados reais</Label>
        <Row className="gap-6">
          <Rating value={4.3} count={128} />
          <Rating value={5} count={12} size="sm" />
          <Rating value={2.1} count={3} size="lg" />
        </Row>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-content-muted">
          Com `count={0}` o componente retorna `null`. Uma avaliação sem quantidade real
          atrás é uma avaliação inventada, e por isso não é renderizável.
        </p>
      </div>
    </Stack>
  );
}

function FeedbackShowcase() {
  return (
    <Stack>
      <div>
        <Label>Skeleton</Label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index}>
              <Skeleton className="aspect-[4/5] w-full rounded-card" />
              <Skeleton className="mt-3 h-4 w-3/4" />
              <Skeleton className="mt-2 h-5 w-1/2" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <EmptyState
          title="Pronto habrá productos aquí"
          description="Estamos preparando esta categoría. Suscríbete al boletín y te avisamos apenas estén disponibles."
          action={<Button variant="outline">Volver al inicio</Button>}
        />

        <ErrorState
          title="No pudimos cargar el catálogo"
          description="Ocurrió un error al consultar los productos. Revisa tu conexión e inténtalo nuevamente."
          onRetry={() => undefined}
        />
      </div>
    </Stack>
  );
}
