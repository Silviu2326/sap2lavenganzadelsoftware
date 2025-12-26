import { 
  BookOpen, FileText, Scale, Calculator, 
  CreditCard, Banknote, Landmark, Wallet, 
  Building2, PieChart, BarChart4, Target, 
  ShoppingCart, ShoppingBag, Receipt, 
  Package, Box, Container, ScanBarcode, 
  Truck, Map, Route, 
  DraftingCompass, FileCog, CalendarClock, CalendarDays, 
  Factory, Activity, Microscope, ClipboardCheck, 
  Wrench, UserCircle, Users, 
  Clock, Calendar, BadgeDollarSign, 
  GraduationCap, Award, Megaphone, 
  Headset, FolderKanban, 
  LineChart, AreaChart, ShieldCheck, Lock, Settings, Database, 
  FileSpreadsheet, FileCheck, ArrowLeftRight, History,
  Briefcase, Network, Split, Table2, Trash2, PlusCircle, 
  ScrollText, Upload, HandCoins, FileInput, UserSquare, 
  CalendarRange, Search, AlertTriangle, FileUp, Hourglass,
  Tags, Undo2, ClipboardList, FilePlus, CheckSquare, FileQuestion, 
  ArrowDownToLine, LayoutList, Clipboard, ListChecks, LayoutGrid, 
  Monitor, Move, ArrowDownCircle, Layers, Smartphone, Locate, Car, 
  TrendingDown, Ruler, Printer,
  GitBranch, Sliders, Zap, ListTodo, TrendingUp, ArrowRightCircle, 
  BarChartHorizontal, MonitorPlay, PackageMinus, Tablet, PackagePlus, 
  RefreshCw, CheckCircle2, Diff, BoxSelect, Gavel, Siren, ScatterChart, 
  Timer, BellRing, Settings2, SlidersHorizontal, Book, FlaskConical, GitCommit,
  UserCog, GitFork, FolderOpen, TableProperties, Stethoscope, Fingerprint, 
  PlayCircle, Gift, DoorOpen, Star, Medal, Palmtree, FileDown, 
  LayoutDashboard, Inbox, GitMerge, FileSearch,
  Magnet, Filter, MessageSquare, Headphones, Server, BadgeCheck, Globe, 
  Coins, UserCheck, Flag, Percent, Copy, Trophy, HeartHandshake,
  Workflow, Binary, Key, FormInput, BrainCircuit, Lightbulb, 
  Send, EyeOff, Archive, ArrowRightLeft, HeartPulse, Terminal, 
  Ticket, CircleDollarSign, Languages, Mail, FileCode, ServerCog,
  KeyRound, DatabaseZap, Radio
} from 'lucide-react';
import { AppGroup } from './types';

export const APP_DATA: AppGroup[] = [
  {
    title: "Finanzas y Control",
    sections: [
      {
        title: "Contabilidad General e Impuestos",
        items: [
          { id: "gl-1", label: "Plan de Cuentas", icon: Network, subLabel: "Editor Jerárquico" },
          { id: "gl-2", label: "Ficha de Cta. Mayor", icon: BookOpen, subLabel: "Detalle Maestro" },
          { id: "gl-3", label: "Asiento Manual", icon: FileText, subLabel: "Registro Directo" },
          { id: "gl-4", label: "Asiento Periódico", icon: History, subLabel: "Plantillas Recurrentes" },
          { id: "gl-5", label: "Periodos Contables", icon: CalendarRange, subLabel: "Apertura/Cierre" },
          { id: "gl-6", label: "Sumas y Saldos", icon: Table2, subLabel: "Balance Comprobación" },
          { id: "gl-7", label: "Estados Financieros", icon: Scale, subLabel: "Balance General y PyG" },
          { id: "gl-8", label: "Estructura Balance", icon: Settings, subLabel: "Configuración Visual" },
          { id: "gl-9", label: "Partidas de Mayor", icon: Search, subLabel: "Visualización Líneas" },
          { id: "gl-10", label: "Config. Impuestos", icon: FileCog, subLabel: "Indicadores IVA" },
          { id: "gl-11", label: "Declaración Fiscal", icon: FileCheck, subLabel: "Reporte Impuestos" }
        ]
      },
      {
        title: "Cuentas por Pagar (AP)",
        items: [
          { id: "ap-1", label: "Ficha Proveedor", icon: UserSquare, subLabel: "Vista Financiera" },
          { id: "ap-2", label: "Factura Financiera", icon: Receipt, subLabel: "Registro Sin Pedido" },
          { id: "ap-3", label: "Solicitud Anticipo", icon: HandCoins, subLabel: "Pago Adelantado" },
          { id: "ap-4", label: "Nota de Crédito", icon: FileInput, subLabel: "Abono Proveedor" },
          { id: "ap-5", label: "Pagos Automáticos", icon: CreditCard, subLabel: "Asistente Masivo" },
          { id: "ap-6", label: "Pago Manual", icon: Banknote, subLabel: "Saliente Individual" },
          { id: "ap-7", label: "Partidas Abiertas", icon: ArrowLeftRight, subLabel: "Compensación" },
          { id: "ap-8", label: "Antigüedad Deuda", icon: Clock, subLabel: "Aging AP" }
        ]
      },
      {
        title: "Cuentas por Cobrar (AR)",
        items: [
          { id: "ar-1", label: "Ficha Cliente", icon: Users, subLabel: "Vista Financiera" },
          { id: "ar-2", label: "Solicitud Anticipo", icon: FileText, subLabel: "Proforma Cobro" },
          { id: "ar-3", label: "Factura Financiera", icon: FileUp, subLabel: "Emisión Directa" },
          { id: "ar-4", label: "Cobro Recibido", icon: Wallet, subLabel: "Ingreso Caja/Banco" },
          { id: "ar-5", label: "Reclamaciones", icon: AlertTriangle, subLabel: "Asistente Dunning" },
          { id: "ar-6", label: "Bloqueos Crédito", icon: Lock, subLabel: "Gestión Riesgo" },
          { id: "ar-7", label: "Antigüedad Saldo", icon: Hourglass, subLabel: "Aging AR" }
        ]
      },
      {
        title: "Tesorería y Caja",
        items: [
          { id: "tr-1", label: "Bancos Propios", icon: Landmark, subLabel: "Configuración Cuentas" },
          { id: "tr-2", label: "Carga Extractos", icon: Upload, subLabel: "Importación Norma 43" },
          { id: "tr-3", label: "Conciliación", icon: ClipboardCheck, subLabel: "Workbench" },
          { id: "tr-4", label: "Gestión Cheques", icon: ScrollText, subLabel: "Talones Emitidos" },
          { id: "tr-5", label: "Caja Chica", icon: Box, subLabel: "Libro Efectivo" },
          { id: "tr-6", label: "Cash Flow", icon: LineChart, subLabel: "Previsión Liquidez" }
        ]
      },
      {
        title: "Activos Fijos",
        items: [
          { id: "fa-1", label: "Ficha Activo", icon: Building2, subLabel: "Maestro Inmovilizado" },
          { id: "fa-2", label: "Alta Activo", icon: PlusCircle, subLabel: "Capitalización" },
          { id: "fa-3", label: "Transferencia", icon: ArrowLeftRight, subLabel: "Cambio Centro/Ubic." },
          { id: "fa-4", label: "Baja / Venta", icon: Trash2, subLabel: "Retiro Activo" },
          { id: "fa-5", label: "Amortización", icon: Calculator, subLabel: "Ejecución Mensual" },
          { id: "fa-6", label: "Cuadro de Activos", icon: FileSpreadsheet, subLabel: "Historial Patrimonio" }
        ]
      },
      {
        title: "Controlling y Costes",
        items: [
          { id: "co-1", label: "Jerarquía CeCo", icon: Network, subLabel: "Estructura Dptos." },
          { id: "co-2", label: "Ficha Centro Coste", icon: Target, subLabel: "Presupuesto/Resp." },
          { id: "co-3", label: "Tipo Actividad", icon: Activity, subLabel: "Tarifas Horas/Mq" },
          { id: "co-4", label: "Distribución", icon: Split, subLabel: "Reparto Manual" }
        ]
      }
    ]
  },
  {
    title: "Cadena de Suministro",
    sections: [
      {
        title: "Datos Maestros de Logística",
        items: [
          { id: "md-1", label: "Maestro de Materiales", icon: Box, subLabel: "Vista 360º Producto" },
          { id: "md-2", label: "Reg. Info Compras", icon: FileText, subLabel: "Precio Proveedor" },
          { id: "md-3", label: "Lista Precios Venta", icon: Tags, subLabel: "Tarifas Clientes" },
          { id: "md-4", label: "Esq. Precios (Pricing)", icon: Calculator, subLabel: "Configuración Cálculo" }
        ]
      },
      {
        title: "Ventas y Distribución (SD)",
        items: [
          { id: "sd-1", label: "Cotización Venta", icon: FileSpreadsheet, subLabel: "Oferta Comercial" },
          { id: "sd-2", label: "Pedido Venta", icon: ShoppingCart, subLabel: "Sales Order" },
          { id: "sd-3", label: "Pedido Devolución", icon: Undo2, subLabel: "RMA / Inversa" },
          { id: "sd-4", label: "Backlog", icon: ClipboardList, subLabel: "Monitor Pendientes" },
          { id: "sd-5", label: "Entrega Salida", icon: Truck, subLabel: "Outbound Delivery" },
          { id: "sd-6", label: "Factura Venta", icon: Receipt, subLabel: "Facturación Final" },
          { id: "sd-7", label: "Flujo Documentos", icon: Network, subLabel: "Traza Completa" },
          { id: "sd-8", label: "Config. Tipos Pedido", icon: Settings, subLabel: "Reglas Negocio" },
          { id: "sd-9", label: "Sales Analytics", icon: BarChart4, subLabel: "Dashboard Ventas" }
        ]
      },
      {
        title: "Compras (MM)",
        items: [
          { id: "mm-1", label: "Solicitud Pedido", icon: FilePlus, subLabel: "Requisición Interna" },
          { id: "mm-2", label: "Bandeja Aprobación", icon: CheckSquare, subLabel: "Workflow" },
          { id: "mm-3", label: "Petición Oferta", icon: FileQuestion, subLabel: "RFQ" },
          { id: "mm-4", label: "Comparativo Ofertas", icon: Scale, subLabel: "Adjudicación" },
          { id: "mm-5", label: "Pedido Compra", icon: ShoppingBag, subLabel: "Purchase Order" },
          { id: "mm-6", label: "Entrada Mercancía", icon: ArrowDownToLine, subLabel: "MIGO / Recepción" },
          { id: "mm-7", label: "Verificación Factura", icon: FileCheck, subLabel: "3-Way Match" },
          { id: "mm-8", label: "Spend Analysis", icon: PieChart, subLabel: "Control Gasto" }
        ]
      },
      {
        title: "Gestión de Inventario (IM)",
        items: [
          { id: "im-1", label: "Resumen Stock", icon: LayoutList, subLabel: "Visión Global" },
          { id: "im-2", label: "Movimientos", icon: ArrowLeftRight, subLabel: "Entradas/Salidas" },
          { id: "im-3", label: "Traslado Cía.", icon: Truck, subLabel: "Inter-Company STO" },
          { id: "im-4", label: "Doc. Inventario", icon: Clipboard, subLabel: "Planificación Conteo" },
          { id: "im-5", label: "Entrada Recuento", icon: ListChecks, subLabel: "Registro Físico" },
          { id: "im-6", label: "Diferencias", icon: Scale, subLabel: "Ajuste Contable" },
          { id: "im-7", label: "Valoración Stock", icon: BadgeDollarSign, subLabel: "Informe Financiero" }
        ]
      },
      {
        title: "Almacenes Avanzados (WMS)",
        items: [
          { id: "wms-1", label: "Estructura Almacén", icon: LayoutGrid, subLabel: "Mapa Bins/Racks" },
          { id: "wms-2", label: "Monitor WMS", icon: Monitor, subLabel: "Centro Control" },
          { id: "wms-3", label: "Orden Transporte", icon: Move, subLabel: "Tarea Operario" },
          { id: "wms-4", label: "Monitor Entradas", icon: ArrowDownCircle, subLabel: "Muelles/Descarga" },
          { id: "wms-5", label: "Gestión Oleadas", icon: Layers, subLabel: "Wave Picking" },
          { id: "wms-6", label: "Estación Packing", icon: Package, subLabel: "Embalaje/Etiquetas" },
          { id: "wms-7", label: "Radiofrecuencia", icon: Smartphone, subLabel: "Emulador RF" }
        ]
      },
      {
        title: "Logística y Transporte",
        items: [
          { id: "tra-1", label: "Doc. Transporte", icon: FileText, subLabel: "Shipment" },
          { id: "tra-2", label: "Planif. Rutas", icon: Map, subLabel: "Optimización" },
          { id: "tra-3", label: "Costes Flete", icon: Calculator, subLabel: "Cálculo Portes" },
          { id: "tra-4", label: "Tracking", icon: Locate, subLabel: "Seguimiento Envíos" },
          { id: "tra-5", label: "Gestión Flota", icon: Car, subLabel: "Vehículos Propios" }
        ]
      },
      {
        title: "Configuración SCM",
        items: [
          { id: "cfg-1", label: "Determinación Lotes", icon: Settings, subLabel: "FEFO / FIFO" },
          { id: "cfg-2", label: "Puntos Pedido", icon: TrendingDown, subLabel: "Min/Max Stock" },
          { id: "cfg-3", label: "Unidades Medida", icon: Ruler, subLabel: "Conversiones" },
          { id: "cfg-4", label: "Rutas Transporte", icon: Route, subLabel: "Tiempos Tránsito" },
          { id: "cfg-5", label: "Textos Impresión", icon: Printer, subLabel: "Notas Legales" },
          { id: "cfg-6", label: "Códigos Barras", icon: ScanBarcode, subLabel: "Etiquetas/EAN" }
        ]
      }
    ]
  },
  {
    title: "Producción y Calidad",
    sections: [
      {
        title: "Ingeniería y Datos Maestros",
        items: [
          { id: "eng-1", label: "Lista Materiales (BOM)", icon: Network, subLabel: "Estructura Producto" },
          { id: "eng-2", label: "Hojas de Ruta", icon: Route, subLabel: "Secuencia Operaciones" },
          { id: "eng-3", label: "Puestos Trabajo", icon: Factory, subLabel: "Maquinaria/Capacidad" },
          { id: "eng-4", label: "Gestión Cambios", icon: GitBranch, subLabel: "Control Versiones" },
          { id: "eng-5", label: "Config. Variantes", icon: Sliders, subLabel: "Dependencias" }
        ]
      },
      {
        title: "Planificación (PP/MRP)",
        items: [
          { id: "pp-1", label: "Ejecución MRP", icon: Zap, subLabel: "Cálculo Necesidades" },
          { id: "pp-2", label: "Lista Nec./Stock", icon: ListTodo, subLabel: "Cabina Planificador" },
          { id: "pp-3", label: "Previsión Demanda", icon: TrendingUp, subLabel: "Forecast Venta" },
          { id: "pp-4", label: "Conv. Órdenes", icon: ArrowRightCircle, subLabel: "Gestión Previsionales" },
          { id: "pp-5", label: "Nivelación Capac.", icon: BarChartHorizontal, subLabel: "Gantt Máquinas" }
        ]
      },
      {
        title: "Ejecución Manufactura (MES)",
        items: [
          { id: "mes-1", label: "Orden Producción", icon: FileCog, subLabel: "Documento Viajero" },
          { id: "mes-2", label: "Monitor Planta", icon: MonitorPlay, subLabel: "OEE Tiempo Real" },
          { id: "mes-3", label: "Salida Materiales", icon: PackageMinus, subLabel: "Consumo MP" },
          { id: "mes-4", label: "Captura Datos", icon: Tablet, subLabel: "Terminal Operario" },
          { id: "mes-5", label: "Entrada PT", icon: PackagePlus, subLabel: "Alta Almacén" },
          { id: "mes-6", label: "Consumo Retro.", icon: RefreshCw, subLabel: "Baja Automática" },
          { id: "mes-7", label: "Cierre Técnico", icon: CheckCircle2, subLabel: "Liquidación Costes" },
          { id: "mes-8", label: "Análisis Desviac.", icon: Diff, subLabel: "Teórico vs Real" }
        ]
      },
      {
        title: "Gestión Calidad (QM)",
        items: [
          { id: "qm-1", label: "Plan Inspección", icon: ClipboardList, subLabel: "Especificaciones" },
          { id: "qm-2", label: "Lote Inspección", icon: BoxSelect, subLabel: "Objeto Control" },
          { id: "qm-3", label: "Registro Rdos.", icon: Microscope, subLabel: "Lab. Entry" },
          { id: "qm-4", label: "Decisión Empleo", icon: Gavel, subLabel: "Apto/No Apto" },
          { id: "qm-5", label: "Aviso Calidad", icon: Siren, subLabel: "No Conformidad" },
          { id: "qm-6", label: "Certificados", icon: Award, subLabel: "Emisión COA" },
          { id: "qm-7", label: "Calibración", icon: Scale, subLabel: "Metrología" },
          { id: "qm-8", label: "Gráficos SPC", icon: ScatterChart, subLabel: "Control Estadístico" }
        ]
      },
      {
        title: "Mantenimiento Planta (PM)",
        items: [
          { id: "pm-1", label: "Ubic. Técnicas", icon: Building2, subLabel: "Jerarquía Planta" },
          { id: "pm-2", label: "Aviso Avería", icon: BellRing, subLabel: "Reporte Fallo" },
          { id: "pm-3", label: "Orden Trabajo", icon: Wrench, subLabel: "Reparación" },
          { id: "pm-4", label: "Plan Preventivo", icon: CalendarRange, subLabel: "Ciclos Mantenim." },
          { id: "pm-5", label: "Programación", icon: CalendarClock, subLabel: "Agenda Técnicos" },
          { id: "pm-6", label: "Fiabilidad", icon: Timer, subLabel: "MTBF / MTTR" }
        ]
      },
      {
        title: "Configuración PP/QM",
        items: [
          { id: "cfg-pp-1", label: "Tipos Orden", icon: Settings2, subLabel: "Clases Documento" },
          { id: "cfg-pp-2", label: "Calendario Fab.", icon: CalendarDays, subLabel: "Turnos/Festivos" },
          { id: "cfg-pp-3", label: "Perfiles MRP", icon: SlidersHorizontal, subLabel: "Parámetros" },
          { id: "cfg-qm-1", label: "Catálogo Defectos", icon: Book, subLabel: "Códigos Falla" },
          { id: "cfg-qm-2", label: "Muestreo", icon: FlaskConical, subLabel: "Reglas Dinámicas" },
          { id: "cfg-pm-1", label: "Estrategias Mant.", icon: GitCommit, subLabel: "Ciclos Frecuencia" }
        ]
      }
    ]
  },
  {
    title: "Capital Humano / HR",
    sections: [
      {
        title: "Administración de Personal (Core HR)",
        items: [
          { id: "hr-core-1", label: "Ficha Maestra", icon: UserCog, subLabel: "Employee Central 360º" },
          { id: "hr-core-2", label: "Organigrama", icon: GitFork, subLabel: "Editor Jerárquico" },
          { id: "hr-core-3", label: "Catálogo Puestos", icon: Briefcase, subLabel: "Job Catalog" },
          { id: "hr-core-4", label: "Historial", icon: History, subLabel: "Movimientos Personal" },
          { id: "hr-core-5", label: "Expedientes", icon: FolderOpen, subLabel: "Document Management" }
        ]
      },
      {
        title: "Gestión de Tiempos y Ausencias",
        items: [
          { id: "hr-time-1", label: "Workbench Tiempos", icon: TableProperties, subLabel: "Time Admin" },
          { id: "hr-time-2", label: "Calendario Equipo", icon: CalendarRange, subLabel: "Planificación Turnos" },
          { id: "hr-time-3", label: "Bolsas Horas", icon: Hourglass, subLabel: "Horas Extra" },
          { id: "hr-time-4", label: "Bajas Médicas", icon: Stethoscope, subLabel: "Gestión IT/Absentismo" },
          { id: "hr-time-5", label: "Terminal Fichaje", icon: Fingerprint, subLabel: "Web Clock-in" }
        ]
      },
      {
        title: "Nómina y Beneficios (Payroll)",
        items: [
          { id: "hr-pay-1", label: "Asistente Nómina", icon: PlayCircle, subLabel: "Payroll Run Wizard" },
          { id: "hr-pay-2", label: "Validación Nómina", icon: ClipboardCheck, subLabel: "Simulación Workbench" },
          { id: "hr-pay-3", label: "Visor Recibo", icon: ScrollText, subLabel: "Payslip Viewer" },
          { id: "hr-pay-4", label: "Embargos", icon: Gavel, subLabel: "Retenciones Judiciales" },
          { id: "hr-pay-5", label: "Fichero Bancos", icon: Landmark, subLabel: "Transferencias SEPA" },
          { id: "hr-pay-6", label: "Impuestos y SS", icon: FileCheck, subLabel: "Legal Reporting" },
          { id: "hr-pay-7", label: "Beneficios", icon: Gift, subLabel: "Retribución Flexible" }
        ]
      },
      {
        title: "Gestión del Talento",
        items: [
          { id: "hr-tal-1", label: "Vacantes", icon: Megaphone, subLabel: "Recruiting" },
          { id: "hr-tal-2", label: "Candidatos", icon: Users, subLabel: "ATS View" },
          { id: "hr-tal-3", label: "Onboarding", icon: DoorOpen, subLabel: "Entradas/Salidas" },
          { id: "hr-tal-4", label: "Evaluación", icon: Star, subLabel: "Performance Review" },
          { id: "hr-tal-5", label: "Objetivos", icon: Target, subLabel: "MBO / OKRs" },
          { id: "hr-tal-6", label: "Catálogo Cursos", icon: BookOpen, subLabel: "LMS" },
          { id: "hr-tal-7", label: "Historial Formativo", icon: Medal, subLabel: "Certificaciones" }
        ]
      },
      {
        title: "Portal del Empleado (ESS/MSS)",
        items: [
          { id: "hr-ess-1", label: "Mi Perfil", icon: UserCircle, subLabel: "ESS Datos Personales" },
          { id: "hr-ess-2", label: "Solicitud Ausencia", icon: Palmtree, subLabel: "Vacaciones" },
          { id: "hr-ess-3", label: "Mis Nóminas", icon: FileDown, subLabel: "Descarga PDF" },
          { id: "hr-mss-1", label: "Dashboard Mánager", icon: LayoutDashboard, subLabel: "MSS Equipo" },
          { id: "hr-mss-2", label: "Aprobaciones", icon: Inbox, subLabel: "Bandeja Entrada" }
        ]
      },
      {
        title: "Configuración y Analítica",
        items: [
          { id: "hr-cfg-1", label: "Conceptos Salar.", icon: Settings2, subLabel: "Wage Types" },
          { id: "hr-cfg-2", label: "Horarios/Convenios", icon: Clock, subLabel: "Work Schedules" },
          { id: "hr-cfg-3", label: "Estructura Empresa", icon: Building2, subLabel: "Sociedades/Divisiones" },
          { id: "hr-cfg-4", label: "Flujos Aprobación", icon: GitMerge, subLabel: "Workflows" },
          { id: "hr-ana-1", label: "Informe Plantilla", icon: BarChart4, subLabel: "Headcount/Rotación" },
          { id: "hr-ana-2", label: "Costes Personal", icon: PieChart, subLabel: "Payroll Analytics" },
          { id: "hr-ana-3", label: "Brecha Salarial", icon: Scale, subLabel: "Registro Retributivo" },
          { id: "hr-ana-4", label: "Auditoría Datos", icon: FileSearch, subLabel: "Log Cambios" },
          { id: "hr-cfg-5", label: "Calendario Festivos", icon: Calendar, subLabel: "Días Inhábiles" }
        ]
      }
    ]
  },
  {
    title: "Relaciones y Servicios",
    sections: [
      {
        title: "CRM Pre-Venta y Marketing",
        items: [
          { id: "leads-1", label: "Gestión de Leads", icon: Magnet, subLabel: "Calificación" },
          { id: "crm-opp-1", label: "Ficha Oportunidad", icon: Target, subLabel: "360º Deal" },
          { id: "crm-pipe-1", label: "Pipeline Ventas", icon: Filter, subLabel: "Funnel Visual" },
          { id: "crm-act-1", label: "Actividades", icon: MessageSquare, subLabel: "Timeline" },
          { id: "mkt-camp-1", label: "Campañas", icon: Megaphone, subLabel: "Planificación ROI" },
          { id: "mkt-seg-1", label: "Segmentación", icon: Users, subLabel: "Target Groups" }
        ]
      },
      {
        title: "Servicio al Cliente (CS)",
        items: [
          { id: "cs-tkt-1", label: "Consola Agente", icon: Headphones, subLabel: "Ticket Management" },
          { id: "cs-ibase-1", label: "Base Instalada", icon: Server, subLabel: "Equipos Cliente" },
          { id: "cs-sla-1", label: "Contratos SLA", icon: BadgeCheck, subLabel: "Niveles Servicio" },
          { id: "cs-war-1", label: "Garantías", icon: ShieldCheck, subLabel: "Coberturas" },
          { id: "cs-kb-1", label: "Knowledge Base", icon: BookOpen, subLabel: "Wiki/FAQs" },
          { id: "cs-portal-1", label: "Portal Cliente", icon: Globe, subLabel: "Self-Service" }
        ]
      },
      {
        title: "Gestión Servicio Campo (FSM)",
        items: [
          { id: "fsm-disp-1", label: "Dispatch Board", icon: Map, subLabel: "Gantt Recursos" },
          { id: "fsm-ord-1", label: "Orden Servicio", icon: Clipboard, subLabel: "Trabajo Campo" },
          { id: "fsm-mob-1", label: "App Técnico", icon: Smartphone, subLabel: "Vista Móvil" },
          { id: "fsm-conf-1", label: "Confirmación", icon: CheckSquare, subLabel: "Time & Material" },
          { id: "fsm-stock-1", label: "Stock Van", icon: Truck, subLabel: "Inventario Móvil" }
        ]
      },
      {
        title: "Gestión Proyectos (PPM)",
        items: [
          { id: "ppm-wbs-1", label: "Estructura WBS", icon: Network, subLabel: "Jerarquía Tareas" },
          { id: "ppm-cost-1", label: "Presupuesto", icon: Coins, subLabel: "Control Costes" },
          { id: "ppm-gantt-1", label: "Gantt Proyecto", icon: CalendarRange, subLabel: "Cronograma" },
          { id: "ppm-staff-1", label: "Staffing", icon: UserCheck, subLabel: "Asignación Recursos" },
          { id: "ppm-cats-1", label: "Imputación Horas", icon: Clock, subLabel: "Timesheet" },
          { id: "ppm-bill-1", label: "Hitos Facturación", icon: Flag, subLabel: "Milestones" },
          { id: "ppm-poc-1", label: "Progreso Físico", icon: Percent, subLabel: "POC %" }
        ]
      },
      {
        title: "Configuración y Analítica",
        items: [
          { id: "cfg-sales-1", label: "Ciclos Venta", icon: Settings2, subLabel: "Etapas Pipeline" },
          { id: "cfg-svc-1", label: "Prioridades", icon: Sliders, subLabel: "Matriz Impacto" },
          { id: "cfg-prob-1", label: "Códigos Servicio", icon: Tags, subLabel: "Fallas/Soluciones" },
          { id: "cfg-proj-1", label: "Plantillas Proy.", icon: Copy, subLabel: "Templates" },
          { id: "ana-sales-1", label: "KPIs Ventas", icon: Trophy, subLabel: "Win/Loss" },
          { id: "ana-svc-1", label: "KPIs Servicio", icon: HeartHandshake, subLabel: "SLA/CSAT" },
          { id: "ana-proj-1", label: "Rentabilidad", icon: TrendingUp, subLabel: "Margen Proyectos" },
          { id: "ana-res-1", label: "Utilización", icon: PieChart, subLabel: "Facturable vs Int." }
        ]
      }
    ]
  },
  {
    title: "Inteligencia y Tecnología",
    sections: [
      {
        title: "Automatización y Orquestación",
        items: [
          { id: "tech-wf-1", label: "Workflow Canvas", icon: Workflow, subLabel: "Diseñador Flujos" },
          { id: "tech-wf-2", label: "Reglas Negocio", icon: Binary, subLabel: "Tablas Decisión" },
          { id: "tech-wf-3", label: "Historial Ejec.", icon: History, subLabel: "Log Procesos" },
          { id: "tech-wf-4", label: "Triggers", icon: Zap, subLabel: "Webhooks/Cron" },
          { id: "tech-wf-5", label: "API Vault", icon: Key, subLabel: "Credenciales" },
          { id: "tech-wf-6", label: "Form Designer", icon: FormInput, subLabel: "Entradas Datos" }
        ]
      },
      {
        title: "Business Intelligence (BI)",
        items: [
          { id: "bi-dash-1", label: "Dashboard Designer", icon: LayoutDashboard, subLabel: "Editor Paneles" },
          { id: "bi-dash-2", label: "Galería Ejecutiva", icon: LayoutGrid, subLabel: "KPIs Rol" },
          { id: "bi-exp-1", label: "Explorador Datos", icon: Table2, subLabel: "Pivot Ad-Hoc" },
          { id: "bi-kpi-1", label: "Gestor Métricas", icon: Target, subLabel: "Objetivos KPI" },
          { id: "bi-cast-1", label: "Broadcasting", icon: Send, subLabel: "Envío Informes" },
          { id: "bi-ml-1", label: "Modelos IA/ML", icon: BrainCircuit, subLabel: "Predictivo" }
        ]
      },
      {
        title: "Administración y Seguridad",
        items: [
          { id: "adm-usr-1", label: "Usuarios", icon: Users, subLabel: "Gestión Altas/Bajas" },
          { id: "adm-role-1", label: "Roles (RBAC)", icon: ShieldCheck, subLabel: "Permisos" },
          { id: "adm-fld-1", label: "Seguridad Campo", icon: EyeOff, subLabel: "Enmascaramiento" },
          { id: "adm-sess-1", label: "Sesiones Activas", icon: Radio, subLabel: "Monitor Accesos" },
          { id: "adm-sso-1", label: "Autenticación", icon: Fingerprint, subLabel: "SSO / MFA" }
        ]
      },
      {
        title: "Gestión Datos e Integración",
        items: [
          { id: "dat-mig-1", label: "Migración", icon: Upload, subLabel: "Importación Masiva" },
          { id: "dat-api-1", label: "API Gateway", icon: ServerCog, subLabel: "Control Tráfico" },
          { id: "dat-qual-1", label: "Desduplicación", icon: Copy, subLabel: "Calidad Datos" },
          { id: "dat-arc-1", label: "Archiving", icon: Archive, subLabel: "Retención Datos" },
          { id: "dat-edi-1", label: "Monitor EDI", icon: ArrowRightLeft, subLabel: "Integraciones" }
        ]
      },
      {
        title: "Monitorización Sistema",
        items: [
          { id: "mon-aud-1", label: "Audit Trail", icon: FileSearch, subLabel: "Log Cambios" },
          { id: "mon-hlth-1", label: "Health Check", icon: HeartPulse, subLabel: "Salud Servidor" },
          { id: "mon-job-1", label: "Batch Jobs", icon: Timer, subLabel: "Tareas Fondo" },
          { id: "mon-log-1", label: "Logs Técnicos", icon: Terminal, subLabel: "Traza Errores" },
          { id: "mon-lic-1", label: "Licencias", icon: Ticket, subLabel: "Cumplimiento" }
        ]
      },
      {
        title: "Configuración Global",
        items: [
          { id: "cfg-gen-1", label: "Parámetros", icon: Settings, subLabel: "General Sistema" },
          { id: "cfg-geo-1", label: "Geografía", icon: Globe, subLabel: "Países/Regiones" },
          { id: "cfg-cur-1", label: "Monedas", icon: CircleDollarSign, subLabel: "Tipos Cambio" },
          { id: "cfg-lang-1", label: "Idiomas", icon: Languages, subLabel: "Traducciones" },
          { id: "cfg-uom-1", label: "Unidades Medida", icon: Ruler, subLabel: "Sistema Métrico" },
          { id: "cfg-smtp-1", label: "Servidor Correo", icon: Mail, subLabel: "Config SMTP" },
          { id: "cfg-prn-1", label: "Impresoras", icon: Printer, subLabel: "Spool" },
          { id: "cfg-out-1", label: "Plantillas", icon: FileCode, subLabel: "Formatos Docs" }
        ]
      }
    ]
  }
];
