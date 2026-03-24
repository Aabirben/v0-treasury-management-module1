"use client"

import { useState, useEffect, useMemo } from 'react'
import {
  LayoutDashboard, Landmark, FileText, TrendingUp, RefreshCw, Globe, Link2, Bell, BarChart2,
  Settings, LogOut, Menu, ChevronDown, ChevronUp, Eye, EyeOff, Edit, Trash2, Check, X,
  Plus, Download, Upload, Search, RotateCcw, AlertTriangle, TrendingDown, Clock, Building2,
  Users, Copy, Filter, Calendar, Info, Lock, CheckCircle, FileX, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import {
  ComposedChart, BarChart, LineChart, PieChart, AreaChart, ResponsiveContainer,
  Bar, Line, Area, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine
} from 'recharts'

// ============== MOCK DATA ==============
const MOCK_USERS = [
  { id:'u1', nom:'Karim Benchekroun', email:'karim@techcorp.ma', password:'demo123', role:'TRESORIER', entreprise_id:'e1',
    permissions:{ canDeclareFlux:true, canValidateFlux:false, canDeleteFlux:false, canImportERP:true, canImportExcel:true, canExport:true, canAccessReporting:true, canConfigureAlertes:true, canAccessMultiDevises:true, canAccessRapprochement:true, canManageUsers:false, canConfigureCBS:false, canViewAllClients:false }},
  { id:'u2', nom:'Nadia El Fassi', email:'nadia@techcorp.ma', password:'demo123', role:'ADMIN_CLIENT', entreprise_id:'e1',
    permissions:{ canDeclareFlux:true, canValidateFlux:true, canDeleteFlux:true, canImportERP:true, canImportExcel:true, canExport:true, canAccessReporting:true, canConfigureAlertes:true, canAccessMultiDevises:true, canAccessRapprochement:true, canManageUsers:true, canConfigureCBS:false, canViewAllClients:false }},
  { id:'u3', nom:'Youssef Tazi', email:'youssef@backoffice-banque.ma', password:'demo123', role:'BACKOFFICE_BANQUE', entreprise_id:null,
    permissions:{ canDeclareFlux:false, canValidateFlux:false, canDeleteFlux:false, canImportERP:false, canImportExcel:false, canExport:true, canAccessReporting:true, canConfigureAlertes:false, canAccessMultiDevises:false, canAccessRapprochement:false, canManageUsers:false, canConfigureCBS:false, canViewAllClients:true }},
  { id:'u4', nom:'Samira Idrissi', email:'samira@adria-admin.ma', password:'demo123', role:'ADMIN_BANQUE', entreprise_id:null,
    permissions:{ canDeclareFlux:false, canValidateFlux:false, canDeleteFlux:false, canImportERP:false, canImportExcel:false, canExport:true, canAccessReporting:true, canConfigureAlertes:false, canAccessMultiDevises:false, canAccessRapprochement:false, canManageUsers:false, canConfigureCBS:true, canViewAllClients:true }},
]

const MOCK_ENTREPRISES = [
  { id:'e1', nom:'TechCorp Maroc SARL', client_code:'TCM-001', segment:'PME', statut:'ACTIF',
    nb_comptes:4, solde_consolide_mad:2668987, nb_alertes:2, flux_en_attente:3,
    modules_actifs:['dashboard','flux','prevision','rapprochement','multidevises','erp','alertes','reporting'] },
  { id:'e2', nom:'Atlas Distribution SA', client_code:'ATD-002', segment:'CORPORATE', statut:'ACTIF',
    nb_comptes:1, solde_consolide_mad:3200000, nb_alertes:0, flux_en_attente:1,
    modules_actifs:['dashboard','flux','prevision','alertes','reporting'] },
  { id:'e3', nom:'Horizon Import Export', client_code:'HIE-003', segment:'PME', statut:'EN_ATTENTE',
    nb_comptes:0, solde_consolide_mad:0, nb_alertes:0, flux_en_attente:0,
    modules_actifs:['dashboard','flux'] },
]

const MOCK_COMPTES = [
  { id:'c1', entreprise_id:'e1', account_number:'007780001234567890001', banque:'Crédit Agricole du Maroc', devise:'MAD', type:'Courant principal',  solde:1842650, seuil_min:300000, seuil_critique:100000, statut:'ACTIF' },
  { id:'c2', entreprise_id:'e1', account_number:'007780001234567890002', banque:'Crédit Agricole du Maroc', devise:'EUR', type:'Devises EUR',         solde:24300,   seuil_min:5000,   seuil_critique:2000,   statut:'ACTIF' },
  { id:'c3', entreprise_id:'e1', account_number:'022140001234567890003', banque:'Attijariwafa Bank',        devise:'USD', type:'Devises USD',         solde:18750,   seuil_min:3000,   seuil_critique:1000,   statut:'ACTIF' },
  { id:'c4', entreprise_id:'e1', account_number:'007780001234567890004', banque:'Crédit Agricole du Maroc', devise:'MAD', type:'Compte salaires',     solde:520000,  seuil_min:200000, seuil_critique:50000,  statut:'ACTIF' },
  { id:'c5', entreprise_id:'e2', account_number:'011250002234567890005', banque:'BMCE Bank',                devise:'MAD', type:'Courant principal',  solde:3200000, seuil_min:500000, seuil_critique:200000, statut:'ACTIF' },
]

const MOCK_FLUX = [
  { id:'f1',  account_number:'007780001234567890001', source:'CBS',    reference:'CBS-2025-0423',    contrepartie:'CNSS Maroc',           montant:87400,  devise:'MAD', date_previsionnelle:'2025-03-05', date_execution:'2025-03-05', sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'Charges sociales', statut:'EXECUTE',    confidence_score:null, is_duplicate:false },
  { id:'f2',  account_number:'007780001234567890001', source:'ERP',    reference:'ERP-FAC-2025-0178', contrepartie:'Client Alpha SARL',    montant:245000, devise:'MAD', date_previsionnelle:'2025-03-15', date_execution:null,         sens:'ENCAISSEMENT', certitude:'PROBABLE',  certitude_coeff:0.7, categorie:'Ventes clients',   statut:'VALIDE',     confidence_score:null, is_duplicate:false },
  { id:'f3',  account_number:'007780001234567890001', source:'ADRIA',  reference:'ADR-VIR-2025-0056', contrepartie:'Fournisseur Beta SARL',montant:120000, devise:'MAD', date_previsionnelle:'2025-03-20', date_execution:null,         sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'Fournisseurs',     statut:'EN_ATTENTE', confidence_score:null, is_duplicate:false },
  { id:'f4',  account_number:'007780001234567890004', source:'ERP',    reference:'ERP-SAL-2025-0310', contrepartie:'Masse salariale Mars', montant:480000, devise:'MAD', date_previsionnelle:'2025-03-28', date_execution:null,         sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'RH - Salaires',    statut:'VALIDE',     confidence_score:null, is_duplicate:false },
  { id:'f5',  account_number:'007780001234567890002', source:'MANUEL', reference:'MAN-2025-0012',     contrepartie:'Techno Export GmbH',   montant:15000,  devise:'EUR', date_previsionnelle:'2025-03-25', date_execution:null,         sens:'ENCAISSEMENT', certitude:'PROBABLE',  certitude_coeff:0.7, categorie:'Ventes clients',   statut:'EN_ATTENTE', confidence_score:null, is_duplicate:false },
  { id:'f6',  account_number:'022140001234567890003', source:'AI',     reference:'AI-PRED-2025-0089', contrepartie:'US Supplier Corp',     montant:8500,   devise:'USD', date_previsionnelle:'2025-04-05', date_execution:null,         sens:'DECAISSEMENT', certitude:'INCERTAIN', certitude_coeff:0.3, categorie:'Fournisseurs',     statut:'BROUILLON',  confidence_score:0.62, is_duplicate:false },
  { id:'f7',  account_number:'007780001234567890001', source:'CBS',    reference:'CBS-2025-0410',     contrepartie:'DGI Impôts',           montant:58200,  devise:'MAD', date_previsionnelle:'2025-03-31', date_execution:null,         sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'Fiscalité',        statut:'VALIDE',     confidence_score:null, is_duplicate:false },
  { id:'f8',  account_number:'007780001234567890001', source:'MANUEL', reference:'MAN-2025-0013',     contrepartie:'Bail Bureau Casablanca',montant:35000, devise:'MAD', date_previsionnelle:'2025-04-01', date_execution:null,         sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'Immobilier',       statut:'VALIDE',     confidence_score:null, is_duplicate:false },
  { id:'f9',  account_number:'007780001234567890001', source:'AI',     reference:'AI-PRED-2025-0090', contrepartie:'Client Beta SA',       montant:180000, devise:'MAD', date_previsionnelle:'2025-04-10', date_execution:null,         sens:'ENCAISSEMENT', certitude:'INCERTAIN', certitude_coeff:0.3, categorie:'Ventes clients',   statut:'BROUILLON',  confidence_score:0.45, is_duplicate:false },
  { id:'f10', account_number:'007780001234567890001', source:'ERP',    reference:'ERP-FAC-2025-0180', contrepartie:'Client Alpha SARL',    montant:245000, devise:'MAD', date_previsionnelle:'2025-03-15', date_execution:null,         sens:'ENCAISSEMENT', certitude:'PROBABLE',  certitude_coeff:0.7, categorie:'Ventes clients',   statut:'VALIDE',     confidence_score:null, is_duplicate:true  },
  { id:'f11', account_number:'007780001234567890001', source:'CBS',    reference:'CBS-2025-0380',     contrepartie:'Assurance MAMDA',      montant:12400,  devise:'MAD', date_previsionnelle:'2025-03-10', date_execution:'2025-03-10', sens:'DECAISSEMENT', certitude:'CONFIRME',  certitude_coeff:1.0, categorie:'Assurances',       statut:'EXECUTE',    confidence_score:null, is_duplicate:false },
  { id:'f12', account_number:'007780001234567890001', source:'ERP',    reference:'ERP-FAC-2025-0201', contrepartie:'Client Gamma SARL',    montant:320000, devise:'MAD', date_previsionnelle:'2025-04-15', date_execution:null,         sens:'ENCAISSEMENT', certitude:'PROBABLE',  certitude_coeff:0.7, categorie:'Ventes clients',   statut:'EN_ATTENTE', confidence_score:null, is_duplicate:false },
]

const MOCK_MOUVEMENTS_CBS = [
  { id:'m1',  account_number:'007780001234567890001', date_valeur:'2025-03-05', date_operation:'2025-03-05', montant:87400,  sens:'DEBIT',  libelle:'COTISATION CNSS MARS 2025',  reference:'CBS-REF-045623', contrepartie:'CNSS',                 statut_rapprochement:'RAPPROCHE',     flux_id:'f1',  anomalie:null },
  { id:'m2',  account_number:'007780001234567890001', date_valeur:'2025-03-10', date_operation:'2025-03-10', montant:320000, sens:'CREDIT', libelle:'VIR RECU CLIENT GAMMA',      reference:'CBS-REF-045701', contrepartie:'Client Gamma SARL',    statut_rapprochement:'NON_RAPPROCHE', flux_id:null,  anomalie:null },
  { id:'m3',  account_number:'007780001234567890001', date_valeur:'2025-03-12', date_operation:'2025-03-12', montant:119800, sens:'DEBIT',  libelle:'VIR FOURNISSEUR BETA',       reference:'CBS-REF-045812', contrepartie:'Fournisseur Beta SARL', statut_rapprochement:'ANOMALIE',      flux_id:'f3',  anomalie:'Écart montant: 200 MAD' },
  { id:'m4',  account_number:'007780001234567890001', date_valeur:'2025-03-15', date_operation:'2025-03-15', montant:58200,  sens:'DEBIT',  libelle:'PAIEMENT DGI ACOMPTE',       reference:'CBS-REF-046001', contrepartie:'DGI',                  statut_rapprochement:'NON_RAPPROCHE', flux_id:null,  anomalie:null },
  { id:'m5',  account_number:'007780001234567890001', date_valeur:'2025-03-10', date_operation:'2025-03-10', montant:12400,  sens:'DEBIT',  libelle:'PRLV ASSURANCE MAMDA',       reference:'CBS-REF-045720', contrepartie:'MAMDA Assurance',      statut_rapprochement:'RAPPROCHE',     flux_id:'f11', anomalie:null },
]

const MOCK_TAUX = [
  { devise:'EUR', taux_achat:10.82, taux_vente:10.95, variation_24h:+0.12, historique_7j:[10.70,10.72,10.68,10.75,10.79,10.81,10.82] },
  { devise:'USD', taux_achat:9.94,  taux_vente:10.07, variation_24h:-0.08, historique_7j:[10.02,9.99,9.97,9.96,9.95,9.95,9.94] },
  { devise:'GBP', taux_achat:12.54, taux_vente:12.71, variation_24h:+0.05, historique_7j:[12.48,12.50,12.51,12.49,12.52,12.53,12.54] },
]

const MOCK_ALERTES = [
  { id:'a1', type:'SOLDE_BAS',               compte_id:'c1', account_number:'007780001234567890001', titre:'Solde bas prévu',              message:'Solde prévisionnel sous le seuil dans 3 jours — 285,000 MAD prévu vs seuil 300,000 MAD', date:'2025-03-28', dismissed:false, severity:'WARNING' },
  { id:'a2', type:'TENSION_PREVISIONNELLE',  compte_id:'c4', account_number:'007780001234567890004', titre:'Tension prévisionnelle',       message:'Seuil critique atteint dans 12 jours après virement masse salariale avril', date:'2025-03-27', dismissed:false, severity:'CRITICAL' },
  { id:'a3', type:'FLUX_NON_RAPPROCHE',      compte_id:'c1', account_number:'007780001234567890001', titre:'Flux non rapproché',           message:'Le mouvement CBS-REF-045701 (320,000 MAD) n\'a pas de correspondance ERP depuis 5 jours', date:'2025-03-26', dismissed:false, severity:'WARNING' },
]

const MOCK_CBS_SYNCS = [
  { id:'s1', date:'2025-03-29', heure:'08:14', source:'Crédit Agricole du Maroc', format:'MT940',   nb_enregistrements:24, duree_ms:342, statut:'SUCCES',   error:null },
  { id:'s2', date:'2025-03-28', heure:'08:05', source:'Crédit Agricole du Maroc', format:'MT940',   nb_enregistrements:18, duree_ms:287, statut:'SUCCES',   error:null },
  { id:'s3', date:'2025-03-27', heure:'08:10', source:'Attijariwafa Bank',        format:'CAMT053', nb_enregistrements:6,  duree_ms:412, statut:'SUCCES',   error:null },
]

const CATEGORY_RULES = [
  { keywords:['salaire','paie','rémunération','masse salariale'], category:'RH - Salaires',    weight:0.92 },
  { keywords:['loyer','bail','location','immobilier'],            category:'Immobilier',        weight:0.90 },
  { keywords:['cnss','cotisation','retraite'],                    category:'Charges sociales',  weight:0.95 },
  { keywords:['facture','fournisseur'],                           category:'Fournisseurs',      weight:0.72 },
  { keywords:['impôt','taxe','dgi','tva'],                        category:'Fiscalité',         weight:0.93 },
  { keywords:['client','vente','commande','encaissement'],        category:'Ventes clients',    weight:0.70 },
  { keywords:['banque','crédit','emprunt','remboursement'],       category:'Financier',         weight:0.85 },
  { keywords:['assurance'],                                       category:'Assurances',        weight:0.88 },
  { keywords:['électricité','eau','téléphone','internet','aws','azure','cloud'], category:'Charges fixes', weight:0.80 },
]

const autoCategorie = (text: string) => {
  const lower = (text||'').toLowerCase()
  let best = { cat:'Autre', score:0 }
  CATEGORY_RULES.forEach(r => {
    const match = r.keywords.some(k => lower.includes(k))
    if (match && r.weight > best.score) best = { cat:r.category, score:r.weight }
  })
  return best.cat
}

// Generate time series data
const generateTimeSeries = () => {
  const data = []
  const baseDate = new Date('2025-03-01')
  let solde = 1842650
  
  for (let i = 0; i < 60; i++) {
    const date = new Date(baseDate)
    date.setDate(date.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]
    const isPast = i < 30
    
    const enc = isPast ? Math.floor(Math.random() * 200000) + 50000 : null
    const dec = isPast ? Math.floor(Math.random() * 150000) + 30000 : null
    const enc_prev = !isPast ? Math.floor(Math.random() * 180000) + 40000 : null
    const dec_prev = !isPast ? Math.floor(Math.random() * 140000) + 25000 : null
    
    if (isPast && enc && dec) solde = solde + enc - dec
    
    data.push({
      date: dateStr,
      solde,
      enc_reel: enc,
      dec_reel: dec,
      enc_prev,
      dec_prev
    })
  }
  return data
}

const TIME_SERIES = generateTimeSeries()

// ============== ROLE BADGE COLORS ==============
const ROLE_COLORS: Record<string, string> = {
  TRESORIER: '#3B6FD4',
  ADMIN_CLIENT: '#7C3AED',
  BACKOFFICE_BANQUE: '#D97706',
  ADMIN_BANQUE: '#DC2626'
}

// ============== SOURCE BADGE COLORS ==============
const SOURCE_COLORS: Record<string, string> = {
  CBS: '#6B7280',
  ERP: '#3B6FD4',
  ADRIA: '#1B2E5E',
  MANUEL: '#7C3AED',
  AI: '#D97706'
}

// ============== CERTITUDE BADGE COLORS ==============
const CERTITUDE_COLORS: Record<string, string> = {
  CONFIRME: '#16A34A',
  PROBABLE: '#D97706',
  INCERTAIN: '#DC2626'
}

// ============== STATUT BADGE COLORS ==============
const STATUT_COLORS: Record<string, string> = {
  BROUILLON: '#6B7280',
  EN_ATTENTE: '#D97706',
  VALIDE: '#16A34A',
  REJETE: '#DC2626',
  EXECUTE: '#1B2E5E'
}

// ============== MAIN APP COMPONENT ==============
export default function TreasuryApp() {
  // Auth state
  const [currentUser, setCurrentUser] = useState<typeof MOCK_USERS[0] | null>(null)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  
  // Navigation state
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [breadcrumb, setBreadcrumb] = useState(['Trésorerie', 'Tableau de bord'])
  
  // Analysis scope
  const [analysisScope, setAnalysisScope] = useState({
    selectedAccount: 'ALL',
    sources: ['CBS','ERP','ADRIA','MANUEL','AI'],
    certitudes: ['CONFIRME','PROBABLE'],
    dateFrom: '',
    dateTo: '',
  })
  
  // Data state
  const [flux, setFlux] = useState(MOCK_FLUX)
  const [alertes, setAlertes] = useState(MOCK_ALERTES)
  const [entreprises] = useState(MOCK_ENTREPRISES)
  const [mouvements] = useState(MOCK_MOUVEMENTS_CBS)
  const [cbsSyncs] = useState(MOCK_CBS_SYNCS)
  
  // UI state
  const [toasts, setToasts] = useState<Array<{id: number, msg: string, type: string}>>([])
  const [unreadCount, setUnreadCount] = useState(3)
  const [loadingExports, setLoadingExports] = useState<Record<string, boolean>>({})
  const [showSourceFilter, setShowSourceFilter] = useState(false)
  const [showCertitudeFilter, setShowCertitudeFilter] = useState(false)
  
  // Modal state
  const [modal, setModal] = useState({ open: false, title: '', message: '', onConfirm: () => {}, danger: false })
  
  // Drawer state
  const [drawer, setDrawer] = useState({ open: false, mode: 'view', data: null as typeof MOCK_FLUX[0] | null, type: '' })
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  
  // Toast functions
  const addToast = (msg: string, type = 'success') => {
    const id = Date.now()
    setToasts(p => [...p, {id, msg, type}])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4000)
  }
  
  // Permission check
  const canDoAction = (permission: string) => {
    return (currentUser?.permissions as Record<string, boolean>)?.[permission] ?? false
  }
  
  // Module check
  const isModuleActive = (moduleName: string) => {
    if (!currentUser?.entreprise_id) return true
    const ent = entreprises.find(e => e.id === currentUser.entreprise_id)
    return ent?.modules_actifs?.includes(moduleName) ?? false
  }
  
  // Download helper
  const downloadFile = (filename: string, content: string) => {
    const BOM = '\uFEFF'
    const blob = new Blob([BOM + content], { type:'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = filename
    document.body.appendChild(a); a.click()
    document.body.removeChild(a); URL.revokeObjectURL(url)
  }
  
  const handleExport = (key: string, filename: string, csvContent: string) => {
    setLoadingExports(p => ({...p, [key]:true}))
    setTimeout(() => {
      downloadFile(filename, csvContent)
      setLoadingExports(p => ({...p, [key]:false}))
      addToast(`${filename} téléchargé avec succès`, 'success')
    }, 1500)
  }
  
  // CSV generators
  const generateCSV_flux = () => {
    const headers = 'Référence;Compte;Source;Certitude;Sens;Contrepartie;Montant;Devise;Date prévisionnelle;Statut'
    const rows = flux.map(f => 
      `${f.reference};${f.account_number};${f.source};${f.certitude};${f.sens};${f.contrepartie};${f.montant};${f.devise};${f.date_previsionnelle};${f.statut}`
    ).join('\n')
    return headers + '\n' + rows
  }
  
  // Login handler
  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      setLoginError('Veuillez remplir tous les champs.')
      return
    }
    const user = MOCK_USERS.find(u => u.email === loginEmail && u.password === loginPassword)
    if (!user) {
      setLoginError('Identifiants incorrects. Veuillez réessayer.')
      return
    }
    setCurrentUser(user)
    setLoginError('')
    if (user.role === 'BACKOFFICE_BANQUE' || user.role === 'ADMIN_BANQUE') {
      setActivePage('dashboard_banque')
      setBreadcrumb(['Banque', 'Tableau de bord'])
    } else {
      setActivePage('dashboard')
      setBreadcrumb(['Trésorerie', 'Tableau de bord'])
    }
  }
  
  // Navigation handler
  const navigate = (page: string, crumbs: string[]) => {
    setActivePage(page)
    setBreadcrumb(crumbs)
    setCurrentPage(1)
  }
  
  // Get accounts for current user
  const userComptes = useMemo(() => {
    if (!currentUser?.entreprise_id) return MOCK_COMPTES
    return MOCK_COMPTES.filter(c => c.entreprise_id === currentUser.entreprise_id)
  }, [currentUser])
  
  // Filter flux based on scope
  const filteredFlux = useMemo(() => {
    return flux.filter(f => {
      if (analysisScope.selectedAccount !== 'ALL' && f.account_number !== analysisScope.selectedAccount) return false
      if (!analysisScope.sources.includes(f.source)) return false
      if (!analysisScope.certitudes.includes(f.certitude)) return false
      return true
    })
  }, [flux, analysisScope])
  
  // Paginated flux
  const paginatedFlux = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredFlux.slice(start, start + pageSize)
  }, [filteredFlux, currentPage, pageSize])
  
  // Total pages
  const totalPages = Math.ceil(filteredFlux.length / pageSize)
  
  // KPI calculations
  const kpis = useMemo(() => {
    const comptes = analysisScope.selectedAccount === 'ALL' 
      ? userComptes 
      : userComptes.filter(c => c.account_number === analysisScope.selectedAccount)
    
    const soldeTotal = comptes.reduce((sum, c) => {
      const taux = c.devise === 'MAD' ? 1 : (MOCK_TAUX.find(t => t.devise === c.devise)?.taux_achat || 1)
      return sum + c.solde * taux
    }, 0)
    
    const encaissementsMois = flux
      .filter(f => f.sens === 'ENCAISSEMENT' && f.statut === 'EXECUTE')
      .reduce((sum, f) => sum + f.montant, 0)
    
    const decaissementsMois = flux
      .filter(f => f.sens === 'DECAISSEMENT' && f.statut === 'EXECUTE')
      .reduce((sum, f) => sum + f.montant, 0)
    
    return {
      soldeTotal,
      encaissementsMois,
      decaissementsMois,
      positionNette: encaissementsMois - decaissementsMois
    }
  }, [userComptes, flux, analysisScope])
  
  // ============== LOGIN PAGE ==============
  if (!currentUser) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #111E3F 0%, #1B2E5E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"DM Sans", system-ui, sans-serif'
      }}>
        <div style={{
          width: 400,
          background: '#FFFFFF',
          borderRadius: 12,
          padding: 32,
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1B2E5E' }}>ADRIA</div>
            <div style={{ fontSize: 12, color: '#64748B' }}>Business & Technology</div>
          </div>
          
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1B2E5E', marginBottom: 8, textAlign: 'center' }}>
            Espace Trésorerie
          </h1>
          <p style={{ fontSize: 13, color: '#64748B', marginBottom: 24, textAlign: 'center' }}>
            Connectez-vous pour accéder à votre tableau de bord
          </p>
          
          {loginError && (
            <div style={{
              background: '#FEE2E2',
              border: '1px solid #DC2626',
              borderRadius: 8,
              padding: 12,
              marginBottom: 16,
              color: '#DC2626',
              fontSize: 13
            }}>
              {loginError}
            </div>
          )}
          
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>
              Adresse email
            </label>
            <input
              type="email"
              value={loginEmail}
              onChange={e => setLoginEmail(e.target.value)}
              placeholder="votre@email.com"
              style={{
                width: '100%',
                height: 40,
                border: '1px solid #DDE3EF',
                borderRadius: 6,
                padding: '0 12px',
                fontSize: 14,
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>
              Mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  height: 40,
                  border: '1px solid #DDE3EF',
                  borderRadius: 6,
                  padding: '0 40px 0 12px',
                  fontSize: 14,
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#64748B'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              height: 40,
              background: '#1B2E5E',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Se connecter
          </button>
          
          <div style={{
            background: '#EEF3FC',
            borderRadius: 8,
            padding: 16,
            marginTop: 24,
            fontSize: 12
          }}>
            <div style={{ fontWeight: 600, color: '#1B2E5E', marginBottom: 8 }}>
              Comptes de démonstration :
            </div>
            <div style={{ color: '#64748B', lineHeight: 1.8 }}>
              <div>Trésorier : karim@techcorp.ma / demo123</div>
              <div>Admin Client : nadia@techcorp.ma / demo123</div>
              <div>Back-office : youssef@backoffice-banque.ma / demo123</div>
              <div>Admin Banque : samira@adria-admin.ma / demo123</div>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // ============== MAIN APP SHELL ==============
  const isClientRole = currentUser.role === 'TRESORIER' || currentUser.role === 'ADMIN_CLIENT'
  
  // Client sidebar items
  const clientMenuItems = [
    { icon: LayoutDashboard, label: 'Tableau de Bord', page: 'dashboard', crumbs: ['Trésorerie', 'Tableau de bord'] },
    { icon: Landmark, label: 'Suivi des Comptes', page: 'comptes', crumbs: ['Trésorerie', 'Suivi des Comptes'] },
    { icon: FileText, label: 'Flux Déclarés', page: 'flux', crumbs: ['Trésorerie', 'Flux Déclarés'] },
    { icon: TrendingUp, label: 'Prévision Trésorerie', page: 'prevision', crumbs: ['Trésorerie', 'Prévision'] },
    { icon: RefreshCw, label: 'Rapprochement', page: 'rapprochement', crumbs: ['Trésorerie', 'Rapprochement'], condition: () => canDoAction('canAccessRapprochement') && isModuleActive('rapprochement') },
    { icon: Globe, label: 'Multi-devises', page: 'multidevises', crumbs: ['Trésorerie', 'Multi-devises'], condition: () => canDoAction('canAccessMultiDevises') && isModuleActive('multidevises') },
    { icon: Link2, label: 'Interface ERP/EBICS', page: 'erp', crumbs: ['Trésorerie', 'Interface ERP/EBICS'] },
    { icon: Bell, label: 'Alertes', page: 'alertes', crumbs: ['Trésorerie', 'Alertes'] },
    { icon: BarChart2, label: 'Reporting', page: 'reporting', crumbs: ['Trésorerie', 'Reporting'] },
    { icon: Settings, label: 'Paramétrage', page: 'parametrage', crumbs: ['Trésorerie', 'Paramétrage'], condition: () => canDoAction('canManageUsers') },
  ]
  
  // Bank sidebar items
  const bankMenuItems = [
    { icon: Building2, label: 'Tableau de Bord Banque', page: 'dashboard_banque', crumbs: ['Banque', 'Tableau de bord'] },
    { icon: Users, label: 'Gestion Entreprises', page: 'entreprises', crumbs: ['Banque', 'Gestion Entreprises'] },
    { icon: BarChart2, label: 'Reporting Global', page: 'reporting_banque', crumbs: ['Banque', 'Reporting'] },
    { icon: Settings, label: 'Paramétrage CBS', page: 'parametrage_cbs', crumbs: ['Banque', 'Paramétrage CBS'], condition: () => canDoAction('canConfigureCBS') },
  ]
  
  const menuItems = isClientRole ? clientMenuItems : bankMenuItems
  
  // ============== STATUS BADGE COMPONENT ==============
  const StatusBadge = ({ type, value }: { type: string, value: string }) => {
    let bgColor = '#F1F5F9'
    let textColor = '#64748B'
    
    if (type === 'source') {
      bgColor = SOURCE_COLORS[value] || '#6B7280'
      textColor = '#FFFFFF'
    } else if (type === 'certitude') {
      bgColor = CERTITUDE_COLORS[value] || '#6B7280'
      textColor = '#FFFFFF'
    } else if (type === 'statut') {
      bgColor = STATUT_COLORS[value] || '#6B7280'
      textColor = '#FFFFFF'
    } else if (type === 'sens') {
      bgColor = value === 'ENCAISSEMENT' ? '#DCFCE7' : '#FEE2E2'
      textColor = value === 'ENCAISSEMENT' ? '#16A34A' : '#DC2626'
    }
    
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        background: bgColor,
        color: textColor
      }}>
        {type === 'sens' && (value === 'ENCAISSEMENT' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />)}
        {value}
      </span>
    )
  }
  
  // ============== KPI CARD COMPONENT ==============
  const KPICard = ({ title, value, suffix = '', trend, trendLabel }: { title: string, value: number | string, suffix?: string, trend?: number, trendLabel?: string }) => (
    <div style={{
      background: '#FFFFFF',
      borderRadius: 10,
      padding: 20,
      boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
    }}>
      <div style={{ fontSize: 12, color: '#64748B', marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#1B2E5E' }}>
        {typeof value === 'number' ? value.toLocaleString('fr-FR') : value} {suffix}
      </div>
      {trend !== undefined && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 4, 
          marginTop: 8,
          fontSize: 12,
          color: trend >= 0 ? '#16A34A' : '#DC2626'
        }}>
          {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend).toFixed(1)}% {trendLabel}
        </div>
      )}
    </div>
  )
  
  // ============== RENDER PAGE CONTENT ==============
  const renderPageContent = () => {
    switch (activePage) {
      // ============== CLIENT DASHBOARD ==============
      case 'dashboard':
        return (
          <div>
            {/* Account selector */}
            <div style={{ marginBottom: 20 }}>
              <select
                value={analysisScope.selectedAccount}
                onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                style={{
                  height: 34,
                  border: '1px solid #DDE3EF',
                  borderRadius: 6,
                  padding: '0 12px',
                  fontSize: 13,
                  minWidth: 300
                }}
              >
                <option value="ALL">Tous les comptes</option>
                {userComptes.map(c => (
                  <option key={c.id} value={c.account_number}>
                    {c.account_number} | {c.banque} | {c.devise}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Alert banner */}
            {alertes.filter(a => !a.dismissed && (analysisScope.selectedAccount === 'ALL' || a.account_number === analysisScope.selectedAccount)).length > 0 && (
              <div style={{
                background: '#FEF3C7',
                border: '1px solid #D97706',
                borderRadius: 8,
                padding: 12,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AlertTriangle size={18} color="#D97706" />
                  <span style={{ color: '#92400E', fontSize: 13 }}>
                    {alertes.filter(a => !a.dismissed)[0]?.titre} — Compte {alertes.filter(a => !a.dismissed)[0]?.account_number}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const id = alertes.filter(a => !a.dismissed)[0]?.id
                    if (id) setAlertes(p => p.map(a => a.id === id ? { ...a, dismissed: true } : a))
                  }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#92400E' }}
                >
                  <X size={18} />
                </button>
              </div>
            )}
            
            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
              <KPICard title="Solde Global Consolidé" value={kpis.soldeTotal} suffix="MAD" trend={2.3} trendLabel="vs mois précédent" />
              <KPICard title="Encaissements du mois" value={kpis.encaissementsMois} suffix="MAD" trend={5.1} trendLabel="vs mois précédent" />
              <KPICard title="Décaissements du mois" value={kpis.decaissementsMois} suffix="MAD" trend={-1.8} trendLabel="vs mois précédent" />
              <KPICard 
                title="Position nette" 
                value={kpis.positionNette} 
                suffix="MAD" 
              />
            </div>
            
            {/* Main Chart */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginBottom: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>
                  Flux de trésorerie — 60 jours (réel + prévisionnel)
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  Barres = réalisé | Lignes = prévisionnel
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={TIME_SERIES.slice(0, 30)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={v => new Date(v).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={v => `${(v/1000).toFixed(0)}k`}
                    label={{ value: 'Montant (MAD)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#64748B' } }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [value.toLocaleString('fr-FR') + ' MAD', '']}
                    labelFormatter={(label) => new Date(label).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    contentStyle={{ borderRadius: 8, border: '1px solid #DDE3EF' }}
                  />
                  <Legend />
                  <Bar dataKey="enc_reel" name="Encaissements réels" fill="#16A34A" />
                  <Bar dataKey="dec_reel" name="Décaissements réels" fill="#DC2626" />
                  <ReferenceLine y={300000} stroke="#DC2626" strokeDasharray="3 3" label={{ value: 'Seuil alerte', position: 'right', fill: '#DC2626', fontSize: 11 }} />
                </ComposedChart>
              </ResponsiveContainer>
              
              <div style={{ display: 'flex', gap: 24, marginTop: 16, fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 12, height: 12, background: '#16A34A', borderRadius: 2 }} />
                  Encaissements réels
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 12, height: 12, background: '#DC2626', borderRadius: 2 }} />
                  Décaissements réels
                </div>
              </div>
            </div>
            
            {/* Bottom row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {/* Pie Chart */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 16 }}>
                  Répartition des soldes par compte
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={userComptes.map(c => ({ name: `${c.account_number.slice(-4)} ${c.devise}`, value: c.solde }))}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {userComptes.map((_, index) => (
                        <Cell key={index} fill={['#3B6FD4', '#16A34A', '#D97706', '#7C3AED'][index % 4]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [value.toLocaleString('fr-FR'), 'Solde']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Recent Operations */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 16 }}>
                  5 dernières opérations
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#F1F5F9' }}>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Date</th>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Libellé</th>
                      <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Montant</th>
                      <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 11, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Sens</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mouvements.slice(0, 5).map(m => (
                      <tr key={m.id} style={{ borderBottom: '1px solid #DDE3EF' }}>
                        <td style={{ padding: '10px 12px', fontSize: 13 }}>{new Date(m.date_operation).toLocaleDateString('fr-FR')}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13 }}>{m.libelle}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>{m.montant.toLocaleString('fr-FR')} MAD</td>
                        <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                          <StatusBadge type="sens" value={m.sens === 'CREDIT' ? 'ENCAISSEMENT' : 'DECAISSEMENT'} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )
      
      // ============== FLUX DECLARES ==============
      case 'flux':
        const pendingFlux = flux.filter(f => f.statut === 'EN_ATTENTE')
        const duplicateFlux = flux.filter(f => f.is_duplicate)
        
        return (
          <div>
            {/* Banners */}
            {canDoAction('canValidateFlux') && pendingFlux.length > 0 && (
              <div style={{
                background: '#FEF3C7',
                border: '1px solid #D97706',
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ color: '#92400E', fontSize: 13 }}>
                  {pendingFlux.length} flux en attente de validation
                </span>
                <button style={{ background: 'none', border: 'none', color: '#D97706', cursor: 'pointer', fontSize: 13 }}>
                  Voir
                </button>
              </div>
            )}
            
            {duplicateFlux.length > 0 && (
              <div style={{
                background: '#FEF3C7',
                border: '1px solid #D97706',
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <AlertTriangle size={18} color="#D97706" />
                <span style={{ color: '#92400E', fontSize: 13 }}>
                  {duplicateFlux.length} doublon(s) potentiel(s) détecté(s)
                </span>
              </div>
            )}
            
            {/* Filter Zone */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #DDE3EF',
              borderRadius: 8,
              padding: '12px 16px',
              marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Compte</label>
                  <select
                    value={analysisScope.selectedAccount}
                    onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                    style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 200 }}
                  >
                    <option value="ALL">Tous les comptes</option>
                    {userComptes.map(c => (
                      <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                    ))}
                  </select>
                </div>
                
                <div style={{ position: 'relative' }}>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Source</label>
                  <button
                    onClick={() => setShowSourceFilter(!showSourceFilter)}
                    style={{
                      height: 34,
                      border: '1px solid #DDE3EF',
                      borderRadius: 6,
                      padding: '0 12px',
                      fontSize: 13,
                      background: '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      minWidth: 150
                    }}
                  >
                    {analysisScope.sources.length === 5 ? 'Toutes les sources' : `${analysisScope.sources.length} sources`}
                    <ChevronDown size={14} />
                  </button>
                  {showSourceFilter && (
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      background: '#FFFFFF',
                      border: '1px solid #DDE3EF',
                      borderRadius: 8,
                      padding: 12,
                      zIndex: 100,
                      minWidth: 180,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}>
                      {['CBS', 'ERP', 'ADRIA', 'MANUEL', 'AI'].map(s => (
                        <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={analysisScope.sources.includes(s)}
                            onChange={e => {
                              if (e.target.checked) {
                                setAnalysisScope(p => ({ ...p, sources: [...p.sources, s] }))
                              } else {
                                setAnalysisScope(p => ({ ...p, sources: p.sources.filter(x => x !== s) }))
                              }
                            }}
                          />
                          <StatusBadge type="source" value={s} />
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                
                <div style={{ position: 'relative' }}>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Certitude</label>
                  <button
                    onClick={() => setShowCertitudeFilter(!showCertitudeFilter)}
                    style={{
                      height: 34,
                      border: '1px solid #DDE3EF',
                      borderRadius: 6,
                      padding: '0 12px',
                      fontSize: 13,
                      background: '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      minWidth: 150
                    }}
                  >
                    {analysisScope.certitudes.length === 3 ? 'Toutes les certitudes' : `${analysisScope.certitudes.length} certitudes`}
                    <ChevronDown size={14} />
                  </button>
                  {showCertitudeFilter && (
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      background: '#FFFFFF',
                      border: '1px solid #DDE3EF',
                      borderRadius: 8,
                      padding: 12,
                      zIndex: 100,
                      minWidth: 180,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}>
                      {['CONFIRME', 'PROBABLE', 'INCERTAIN'].map(c => (
                        <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={analysisScope.certitudes.includes(c)}
                            onChange={e => {
                              if (e.target.checked) {
                                setAnalysisScope(p => ({ ...p, certitudes: [...p.certitudes, c] }))
                              } else {
                                setAnalysisScope(p => ({ ...p, certitudes: p.certitudes.filter(x => x !== c) }))
                              }
                            }}
                          />
                          <StatusBadge type="certitude" value={c} />
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => {}}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#1B2E5E',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <Search size={14} />
                  Rechercher
                </button>
                
                <button
                  onClick={() => setAnalysisScope({
                    selectedAccount: 'ALL',
                    sources: ['CBS','ERP','ADRIA','MANUEL','AI'],
                    certitudes: ['CONFIRME','PROBABLE'],
                    dateFrom: '',
                    dateTo: '',
                  })}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: 'none',
                    color: '#3B6FD4',
                    border: 'none',
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Réinitialiser
                </button>
              </div>
            </div>
            
            {/* Results bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 13, color: '#64748B' }}>{filteredFlux.length} résultat(s)</span>
                {pendingFlux.length > 0 && canDoAction('canValidateFlux') && (
                  <span style={{
                    background: '#FEF3C7',
                    color: '#92400E',
                    padding: '2px 8px',
                    borderRadius: 4,
                    fontSize: 11,
                    fontWeight: 600
                  }}>
                    {pendingFlux.length} en attente
                  </span>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: 8 }}>
                {canDoAction('canDeclareFlux') && (
                  <button
                    onClick={() => setDrawer({ open: true, mode: 'create', data: null, type: 'flux' })}
                    style={{
                      height: 34,
                      padding: '0 16px',
                      background: '#1B2E5E',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 6,
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6
                    }}
                  >
                    <Plus size={14} />
                    Ajouter un flux
                  </button>
                )}
                
                {canDoAction('canExport') && (
                  <>
                    <button
                      onClick={() => handleExport('flux_excel', 'flux_declares.csv', generateCSV_flux())}
                      disabled={loadingExports['flux_excel']}
                      style={{
                        height: 34,
                        padding: '0 12px',
                        background: '#FFFFFF',
                        color: '#1B2E5E',
                        border: '1px solid #1B2E5E',
                        borderRadius: 6,
                        fontSize: 13,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6
                      }}
                    >
                      <Download size={14} />
                      {loadingExports['flux_excel'] ? 'Export...' : 'Excel'}
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {/* Table */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              overflow: 'hidden'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', height: 40 }}>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Référence</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Compte</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Source</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Certitude</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Sens</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Contrepartie</th>
                    <th style={{ padding: '0 12px', textAlign: 'right', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Montant</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Date prév.</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Statut</th>
                    <th style={{ padding: '0 12px', textAlign: 'center', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', width: 100 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedFlux.length === 0 ? (
                    <tr>
                      <td colSpan={10} style={{ padding: 40, textAlign: 'center' }}>
                        <FileX size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
                        <div style={{ color: '#64748B', fontSize: 14 }}>Aucun résultat pour ces filtres</div>
                        <button
                          onClick={() => setAnalysisScope({
                            selectedAccount: 'ALL',
                            sources: ['CBS','ERP','ADRIA','MANUEL','AI'],
                            certitudes: ['CONFIRME','PROBABLE'],
                            dateFrom: '',
                            dateTo: '',
                          })}
                          style={{ marginTop: 12, background: 'none', border: 'none', color: '#3B6FD4', cursor: 'pointer', fontSize: 13 }}
                        >
                          Réinitialiser les filtres
                        </button>
                      </td>
                    </tr>
                  ) : (
                    paginatedFlux.map(f => (
                      <tr key={f.id} style={{ borderBottom: '1px solid #DDE3EF', height: 44 }}>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            {f.reference}
                            {f.is_duplicate && (
                              <span title="Ce flux est similaire à un autre. Vérifiez avant de valider." style={{ color: '#D97706' }}>
                                <AlertTriangle size={14} />
                              </span>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>
                          <div style={{ fontSize: 12 }}>{f.account_number.slice(-8)}</div>
                          <div style={{ fontSize: 11, color: '#64748B' }}>{userComptes.find(c => c.account_number === f.account_number)?.banque}</div>
                        </td>
                        <td style={{ padding: '0 12px' }}><StatusBadge type="source" value={f.source} /></td>
                        <td style={{ padding: '0 12px' }}><StatusBadge type="certitude" value={f.certitude} /></td>
                        <td style={{ padding: '0 12px' }}><StatusBadge type="sens" value={f.sens} /></td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{f.contrepartie}</td>
                        <td style={{ padding: '0 12px', fontSize: 13, textAlign: 'right', fontWeight: 600 }}>
                          {f.montant.toLocaleString('fr-FR')} {f.devise}
                        </td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{new Date(f.date_previsionnelle).toLocaleDateString('fr-FR')}</td>
                        <td style={{ padding: '0 12px' }}><StatusBadge type="statut" value={f.statut} /></td>
                        <td style={{ padding: '0 12px' }}>
                          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                            <button
                              onClick={() => setDrawer({ open: true, mode: 'view', data: f, type: 'flux' })}
                              style={{
                                width: 28,
                                height: 28,
                                border: 'none',
                                borderRadius: 6,
                                background: 'transparent',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              <Eye size={16} color="#64748B" />
                            </button>
                            {canDoAction('canValidateFlux') && f.statut === 'EN_ATTENTE' && (
                              <>
                                <button
                                  onClick={() => {
                                    setFlux(p => p.map(x => x.id === f.id ? { ...x, statut: 'VALIDE' } : x))
                                    addToast('Flux validé avec succès')
                                  }}
                                  style={{
                                    width: 28,
                                    height: 28,
                                    border: 'none',
                                    borderRadius: 6,
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}
                                >
                                  <Check size={16} color="#16A34A" />
                                </button>
                                <button
                                  onClick={() => {
                                    setModal({
                                      open: true,
                                      title: 'Rejeter le flux',
                                      message: `Êtes-vous sûr de vouloir rejeter le flux ${f.reference} ?`,
                                      onConfirm: () => {
                                        setFlux(p => p.map(x => x.id === f.id ? { ...x, statut: 'REJETE' } : x))
                                        addToast('Flux rejeté')
                                        setModal(p => ({ ...p, open: false }))
                                      },
                                      danger: true
                                    })
                                  }}
                                  style={{
                                    width: 28,
                                    height: 28,
                                    border: 'none',
                                    borderRadius: 6,
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}
                                >
                                  <X size={16} color="#DC2626" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              
              {/* Pagination */}
              {filteredFlux.length > 0 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 16px',
                  borderTop: '1px solid #DDE3EF'
                }}>
                  <span style={{ fontSize: 12, color: '#64748B' }}>
                    Affichage {(currentPage - 1) * pageSize + 1} à {Math.min(currentPage * pageSize, filteredFlux.length)} sur {filteredFlux.length} résultats
                  </span>
                  
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      style={{
                        padding: '6px 12px',
                        border: 'none',
                        borderRadius: 4,
                        background: 'transparent',
                        color: currentPage === 1 ? '#94A3B8' : '#1E293B',
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        fontSize: 13
                      }}
                    >
                      Précédent
                    </button>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(p => (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        style={{
                          width: 28,
                          height: 28,
                          border: 'none',
                          borderRadius: 4,
                          background: currentPage === p ? '#1B2E5E' : 'transparent',
                          color: currentPage === p ? '#FFFFFF' : '#1E293B',
                          cursor: 'pointer',
                          fontSize: 13
                        }}
                      >
                        {p}
                      </button>
                    ))}
                    
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      style={{
                        padding: '6px 12px',
                        border: 'none',
                        borderRadius: 4,
                        background: 'transparent',
                        color: currentPage === totalPages ? '#94A3B8' : '#1E293B',
                        cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        fontSize: 13
                      }}
                    >
                      Suivant
                    </button>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Lignes par page</span>
                    <select
                      value={pageSize}
                      onChange={e => {
                        setPageSize(Number(e.target.value))
                        setCurrentPage(1)
                      }}
                      style={{ height: 28, border: '1px solid #DDE3EF', borderRadius: 4, fontSize: 12 }}
                    >
                      <option value={10}>10</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      
      // ============== PREVISION ==============
      case 'prevision':
        return (
          <div>
            <div style={{ display: 'flex', gap: 24 }}>
              {/* Left panel - Configurator */}
              <div style={{ width: 280, flexShrink: 0 }}>
                <div style={{
                  background: '#FFFFFF',
                  borderRadius: 10,
                  padding: 20,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1B2E5E', marginBottom: 16 }}>
                    PÉRIMÈTRE D&apos;ANALYSE
                  </div>
                  
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 8 }}>
                      Comptes inclus
                    </label>
                    {userComptes.map(c => (
                      <label key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 12, cursor: 'pointer' }}>
                        <input type="checkbox" defaultChecked />
                        {c.account_number.slice(-8)} | {c.devise}
                      </label>
                    ))}
                  </div>
                  
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 8 }}>
                      Horizon
                    </label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {['7j', '30j', '90j'].map(h => (
                        <button key={h} style={{
                          flex: 1,
                          height: 32,
                          border: h === '30j' ? '2px solid #1B2E5E' : '1px solid #DDE3EF',
                          borderRadius: 6,
                          background: h === '30j' ? '#EEF3FC' : '#FFFFFF',
                          color: h === '30j' ? '#1B2E5E' : '#64748B',
                          fontSize: 12,
                          cursor: 'pointer'
                        }}>
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 8 }}>
                      Scénario
                    </label>
                    {['Pessimiste', 'Réaliste', 'Optimiste'].map((s, i) => (
                      <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 12, cursor: 'pointer' }}>
                        <input type="radio" name="scenario" defaultChecked={i === 1} />
                        {s}
                      </label>
                    ))}
                  </div>
                  
                  <button style={{
                    width: '100%',
                    height: 34,
                    background: '#1B2E5E',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}>
                    Calculer la prévision
                  </button>
                  
                  <div style={{ marginTop: 12, fontSize: 11, color: '#64748B' }}>
                    Dernière mise à jour: il y a 2h
                  </div>
                </div>
              </div>
              
              {/* Right panel - Results */}
              <div style={{ flex: 1 }}>
                {/* KPIs */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
                  <KPICard title="J+7" value={1756000} suffix="MAD" />
                  <KPICard title="J+30" value={1523000} suffix="MAD" />
                  <KPICard title="J+90" value={1892000} suffix="MAD" />
                  <div style={{
                    background: '#FEF3C7',
                    borderRadius: 10,
                    padding: 20
                  }}>
                    <div style={{ fontSize: 12, color: '#92400E', marginBottom: 8 }}>Tension</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#D97706' }}>J+12</div>
                    <div style={{ fontSize: 11, color: '#92400E', marginTop: 8 }}>Seuil atteint</div>
                  </div>
                </div>
                
                {/* Chart */}
                <div style={{
                  background: '#FFFFFF',
                  borderRadius: 10,
                  padding: 20,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
                }}>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>
                      Prévision de trésorerie — Réaliste — 30 jours
                    </div>
                    <div style={{ fontSize: 12, color: '#64748B' }}>
                      Zone colorée = intervalle pessimiste/optimiste
                    </div>
                  </div>
                  
                  <ResponsiveContainer width="100%" height={300}>
                    <ComposedChart data={TIME_SERIES}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        tickFormatter={v => new Date(v).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                      />
                      <YAxis 
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        tickFormatter={v => `${(v/1000000).toFixed(1)}M`}
                        label={{ value: 'Solde (MAD)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#64748B' } }}
                      />
                      <Tooltip 
                        formatter={(value: number) => [value.toLocaleString('fr-FR') + ' MAD', '']}
                        labelFormatter={(label) => new Date(label).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        contentStyle={{ borderRadius: 8, border: '1px solid #DDE3EF' }}
                      />
                      <Legend />
                      <Area dataKey="solde" name="Intervalle" fill="#3B6FD4" fillOpacity={0.1} stroke="none" />
                      <Line type="monotone" dataKey="solde" name="Solde réel" stroke="#1B2E5E" strokeWidth={2} dot={false} />
                      <ReferenceLine y={300000} stroke="#D97706" strokeDasharray="3 3" label={{ value: 'Seuil alerte', position: 'right', fill: '#D97706', fontSize: 11 }} />
                      <ReferenceLine y={0} stroke="#DC2626" label={{ value: 'Zéro', position: 'right', fill: '#DC2626', fontSize: 11 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )
      
      // ============== ALERTES ==============
      case 'alertes':
        const activeAlertes = alertes.filter(a => !a.dismissed && (analysisScope.selectedAccount === 'ALL' || a.account_number === analysisScope.selectedAccount))
        
        return (
          <div>
            {/* Filter */}
            <div style={{ marginBottom: 20 }}>
              <select
                value={analysisScope.selectedAccount}
                onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 300 }}
              >
                <option value="ALL">Tous les comptes</option>
                {userComptes.map(c => (
                  <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                ))}
              </select>
            </div>
            
            {/* Alerts list */}
            {activeAlertes.length === 0 ? (
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 60,
                textAlign: 'center',
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <CheckCircle size={48} color="#16A34A" style={{ marginBottom: 16 }} />
                <div style={{ fontSize: 16, color: '#1E293B', fontWeight: 600 }}>Aucune alerte active pour ce compte</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activeAlertes.map(a => {
                  const iconMap: Record<string, typeof AlertTriangle> = {
                    SOLDE_BAS: AlertTriangle,
                    TENSION_PREVISIONNELLE: TrendingDown,
                    FLUX_NON_RAPPROCHE: RefreshCw,
                    ECART_CHANGE: Globe,
                    ECHEANCE_FLUX: Clock
                  }
                  const colorMap: Record<string, string> = {
                    CRITICAL: '#DC2626',
                    WARNING: '#D97706',
                    INFO: '#3B6FD4'
                  }
                  const Icon = iconMap[a.type] || AlertTriangle
                  const color = colorMap[a.severity] || '#D97706'
                  
                  return (
                    <div key={a.id} style={{
                      background: '#FFFFFF',
                      borderRadius: 10,
                      padding: 16,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
                      borderLeft: `4px solid ${color}`,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 16
                    }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: color + '15',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Icon size={20} color={color} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B' }}>{a.titre}</div>
                            <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{a.account_number}</div>
                          </div>
                          <button
                            onClick={() => {
                              setAlertes(p => p.map(x => x.id === a.id ? { ...x, dismissed: true } : x))
                              setUnreadCount(p => Math.max(0, p - 1))
                            }}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <div style={{ fontSize: 13, color: '#64748B', marginTop: 8 }}>{a.message}</div>
                        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 8 }}>{new Date(a.date).toLocaleDateString('fr-FR')}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      
      // ============== BANK DASHBOARD ==============
      case 'dashboard_banque':
        const totalClients = entreprises.filter(e => e.statut === 'ACTIF').length
        const totalEncours = entreprises.reduce((sum, e) => sum + e.solde_consolide_mad, 0)
        const clientsEnAlerte = entreprises.filter(e => e.nb_alertes > 0).length
        
        return (
          <div>
            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
              <KPICard title="Clients actifs" value={totalClients} />
              <KPICard title="Encours total MAD" value={totalEncours} />
              <KPICard title="Clients en alerte" value={clientsEnAlerte} />
              <KPICard title="Rapprochements en attente" value={5} />
            </div>
            
            {/* Alerts section */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginBottom: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 4 }}>
                ALERTES ET URGENCES
              </div>
              <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>
                Situations nécessitant une attention immédiate
              </div>
              
              {clientsEnAlerte === 0 ? (
                <div style={{ textAlign: 'center', padding: 20, color: '#16A34A' }}>
                  <CheckCircle size={32} style={{ marginBottom: 8 }} />
                  <div>Aucune situation critique — tous les clients sont nominaux</div>
                </div>
              ) : (
                entreprises.filter(e => e.nb_alertes > 0).map(e => (
                  <div key={e.id} style={{
                    padding: 12,
                    borderRadius: 8,
                    background: '#FEF3C7',
                    marginBottom: 8,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#92400E' }}>{e.nom}</div>
                      <div style={{ fontSize: 12, color: '#B45309' }}>{e.nb_alertes} alertes actives</div>
                    </div>
                    <button style={{
                      padding: '6px 12px',
                      background: 'none',
                      border: '1px solid #D97706',
                      borderRadius: 6,
                      color: '#D97706',
                      fontSize: 12,
                      cursor: 'pointer'
                    }}>
                      Voir
                    </button>
                  </div>
                ))
              )}
            </div>
            
            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 16 }}>
                  Flux en attente par entreprise
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={entreprises.filter(e => e.flux_en_attente > 0)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="nom" tick={{ fontSize: 10, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip />
                    <Bar dataKey="flux_en_attente" fill="#D97706" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 16 }}>
                  Encours par client (MAD)
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={entreprises} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={v => `${(v/1000000).toFixed(1)}M`} />
                    <YAxis dataKey="nom" type="category" tick={{ fontSize: 10, fill: '#64748B' }} width={120} />
                    <Tooltip formatter={(value: number) => [value.toLocaleString('fr-FR') + ' MAD', 'Solde']} />
                    <Bar dataKey="solde_consolide_mad" fill="#3B6FD4" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )
      
      // ============== ENTREPRISES (BANQUE) ==============
      case 'entreprises':
        return (
          <div>
            {/* Filter Zone */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #DDE3EF',
              borderRadius: 8,
              padding: '12px 16px',
              marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Rechercher</label>
                  <input
                    type="text"
                    placeholder="Nom ou code..."
                    style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Segment</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option>Tous</option>
                    <option>PME</option>
                    <option>CORPORATE</option>
                  </select>
                </div>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Search size={14} />
                  Rechercher
                </button>
              </div>
            </div>
            
            {/* Results bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: '#64748B' }}>{entreprises.length} entreprise(s)</span>
              <button
                onClick={() => handleExport('entreprises', 'entreprises.csv', 'Nom;Code;Segment;Solde;Alertes;Statut\n' + entreprises.map(e => `${e.nom};${e.client_code};${e.segment};${e.solde_consolide_mad};${e.nb_alertes};${e.statut}`).join('\n'))}
                style={{
                  height: 34,
                  padding: '0 12px',
                  background: '#FFFFFF',
                  color: '#1B2E5E',
                  border: '1px solid #1B2E5E',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <Download size={14} />
                Exporter CSV
              </button>
            </div>
            
            {/* Table */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              overflow: 'hidden'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', height: 40 }}>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Entreprise</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Code</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Segment</th>
                    <th style={{ padding: '0 12px', textAlign: 'right', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Solde MAD</th>
                    <th style={{ padding: '0 12px', textAlign: 'center', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Flux attente</th>
                    <th style={{ padding: '0 12px', textAlign: 'center', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Alertes</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Statut</th>
                    <th style={{ padding: '0 12px', textAlign: 'center', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', width: 80 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {entreprises.map(e => (
                    <tr key={e.id} style={{ borderBottom: '1px solid #DDE3EF', height: 44 }}>
                      <td style={{ padding: '0 12px', fontSize: 13, fontWeight: 500 }}>{e.nom}</td>
                      <td style={{ padding: '0 12px', fontSize: 13, color: '#64748B' }}>{e.client_code}</td>
                      <td style={{ padding: '0 12px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: e.segment === 'CORPORATE' ? '#EEF3FC' : '#F1F5F9',
                          color: e.segment === 'CORPORATE' ? '#3B6FD4' : '#64748B'
                        }}>
                          {e.segment}
                        </span>
                      </td>
                      <td style={{ padding: '0 12px', fontSize: 13, textAlign: 'right', fontWeight: 600 }}>{e.solde_consolide_mad.toLocaleString('fr-FR')}</td>
                      <td style={{ padding: '0 12px', textAlign: 'center' }}>
                        {e.flux_en_attente > 0 && (
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 600,
                            background: '#FEF3C7',
                            color: '#D97706'
                          }}>
                            {e.flux_en_attente}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '0 12px', textAlign: 'center' }}>
                        {e.nb_alertes > 0 && (
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: 4,
                            fontSize: 11,
                            fontWeight: 600,
                            background: '#FEE2E2',
                            color: '#DC2626'
                          }}>
                            {e.nb_alertes}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '0 12px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: e.statut === 'ACTIF' ? '#DCFCE7' : '#FEF3C7',
                          color: e.statut === 'ACTIF' ? '#16A34A' : '#D97706'
                        }}>
                          {e.statut}
                        </span>
                      </td>
                      <td style={{ padding: '0 12px', textAlign: 'center' }}>
                        <button style={{
                          width: 28,
                          height: 28,
                          border: 'none',
                          borderRadius: 6,
                          background: 'transparent',
                          cursor: 'pointer'
                        }}>
                          <Eye size={16} color="#64748B" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      
      // ============== SUIVI DES COMPTES ==============
      case 'comptes':
        const comptesViewMode = 'table' as 'table' | 'chart'
        const selectedCompteFilter = analysisScope.selectedAccount
        const filteredMouvements = mouvements.filter(m => 
          selectedCompteFilter === 'ALL' || m.account_number === selectedCompteFilter
        )
        
        // Calculate running balance
        let runningBalance = selectedCompteFilter !== 'ALL' 
          ? (userComptes.find(c => c.account_number === selectedCompteFilter)?.solde || 0)
          : userComptes.reduce((sum, c) => sum + c.solde, 0)
        
        const mouvementsWithBalance = filteredMouvements.map(m => {
          const impact = m.sens === 'CREDIT' ? m.montant : -m.montant
          runningBalance += impact
          return { ...m, solde_progressif: runningBalance - impact }
        }).reverse()
        
        return (
          <div>
            {/* Filter Zone */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #DDE3EF',
              borderRadius: 8,
              padding: '12px 16px',
              marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Compte *</label>
                  <select
                    value={analysisScope.selectedAccount}
                    onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                    style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 280 }}
                  >
                    <option value="ALL">Tous les comptes</option>
                    {userComptes.map(c => (
                      <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Date début</label>
                  <input type="date" style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Date fin</label>
                  <input type="date" style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Type</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option value="ALL">Tous</option>
                    <option value="DEBIT">Débit</option>
                    <option value="CREDIT">Crédit</option>
                  </select>
                </div>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Search size={14} />
                  Rechercher
                </button>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: 'none',
                  color: '#3B6FD4',
                  border: 'none',
                  fontSize: 13,
                  cursor: 'pointer'
                }}>
                  Réinitialiser
                </button>
              </div>
            </div>
            
            {/* Results bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: '#64748B' }}>{filteredMouvements.length} opération(s)</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => handleExport('mouvements', 'mouvements_compte.csv', 
                    'Date;Libellé;Référence;Débit;Crédit;Solde\n' + 
                    filteredMouvements.map(m => 
                      `${m.date_operation};${m.libelle};${m.reference};${m.sens === 'DEBIT' ? m.montant : ''};${m.sens === 'CREDIT' ? m.montant : ''};`
                    ).join('\n')
                  )}
                  style={{
                    height: 34,
                    padding: '0 12px',
                    background: '#FFFFFF',
                    color: '#1B2E5E',
                    border: '1px solid #1B2E5E',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6
                  }}
                >
                  <Download size={14} />
                  Excel
                </button>
              </div>
            </div>
            
            {/* Table */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              overflow: 'hidden',
              marginBottom: 24
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', height: 40 }}>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Date opération</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Date valeur</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Libellé</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Référence</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Contrepartie</th>
                    <th style={{ padding: '0 12px', textAlign: 'right', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Débit</th>
                    <th style={{ padding: '0 12px', textAlign: 'right', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Crédit</th>
                    <th style={{ padding: '0 12px', textAlign: 'right', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Solde</th>
                  </tr>
                </thead>
                <tbody>
                  {mouvementsWithBalance.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ padding: 40, textAlign: 'center' }}>
                        <Calendar size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
                        <div style={{ color: '#64748B', fontSize: 14 }}>Aucune transaction sur cette période</div>
                      </td>
                    </tr>
                  ) : (
                    mouvementsWithBalance.map(m => (
                      <tr key={m.id} style={{ borderBottom: '1px solid #DDE3EF', height: 44 }}>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{new Date(m.date_operation).toLocaleDateString('fr-FR')}</td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{new Date(m.date_valeur).toLocaleDateString('fr-FR')}</td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{m.libelle}</td>
                        <td style={{ padding: '0 12px', fontSize: 12, color: '#64748B' }}>{m.reference}</td>
                        <td style={{ padding: '0 12px', fontSize: 13 }}>{m.contrepartie}</td>
                        <td style={{ padding: '0 12px', fontSize: 13, textAlign: 'right', color: '#DC2626', fontWeight: 500 }}>
                          {m.sens === 'DEBIT' ? m.montant.toLocaleString('fr-FR') : ''}
                        </td>
                        <td style={{ padding: '0 12px', fontSize: 13, textAlign: 'right', color: '#16A34A', fontWeight: 500 }}>
                          {m.sens === 'CREDIT' ? m.montant.toLocaleString('fr-FR') : ''}
                        </td>
                        <td style={{ padding: '0 12px', fontSize: 13, textAlign: 'right', fontWeight: 600 }}>
                          {m.solde_progressif.toLocaleString('fr-FR')} MAD
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Balance evolution chart */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>
                  Évolution du solde {selectedCompteFilter !== 'ALL' ? `— ${selectedCompteFilter.slice(-8)}` : ''}
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  Progression du solde sur la période sélectionnée
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={TIME_SERIES.slice(0, 30)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={v => new Date(v).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    tickFormatter={v => `${(v/1000000).toFixed(1)}M`}
                    label={{ value: 'Solde (MAD)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fill: '#64748B' } }}
                  />
                  <Tooltip 
                    formatter={(value: number) => [value.toLocaleString('fr-FR') + ' MAD', 'Solde']}
                    labelFormatter={(label) => new Date(label).toLocaleDateString('fr-FR')}
                    contentStyle={{ borderRadius: 8, border: '1px solid #DDE3EF' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="solde" name="Solde" stroke="#1B2E5E" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )
      
      // ============== RAPPROCHEMENT BANCAIRE ==============
      case 'rapprochement':
        if (!isModuleActive('rapprochement')) {
          return (
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 60,
              textAlign: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <Lock size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
              <div style={{ fontSize: 16, color: '#1B2E5E', fontWeight: 600, marginBottom: 8 }}>Module non activé</div>
              <div style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>Le module Rapprochement n&apos;est pas activé pour votre entreprise.</div>
              <button onClick={() => navigate('dashboard', ['Trésorerie', 'Tableau de bord'])} style={{ padding: '8px 16px', background: 'none', border: 'none', color: '#3B6FD4', fontSize: 13, cursor: 'pointer' }}>
                Retour au tableau de bord
              </button>
            </div>
          )
        }
        
        const rapprochementMouvements = mouvements.filter(m => analysisScope.selectedAccount === 'ALL' || m.account_number === analysisScope.selectedAccount)
        const rapproches = rapprochementMouvements.filter(m => m.statut_rapprochement === 'RAPPROCHE').length
        const nonRapproches = rapprochementMouvements.filter(m => m.statut_rapprochement === 'NON_RAPPROCHE').length
        const anomalies = rapprochementMouvements.filter(m => m.statut_rapprochement === 'ANOMALIE').length
        const tauxRapprochement = rapprochementMouvements.length > 0 ? Math.round((rapproches / rapprochementMouvements.length) * 100) : 0
        
        return (
          <div>
            {/* Info box */}
            <div style={{
              background: '#EEF3FC',
              border: '1px solid #3B6FD4',
              borderRadius: 8,
              padding: 12,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}>
              <Info size={20} color="#3B6FD4" />
              <span style={{ fontSize: 13, color: '#1B2E5E' }}>
                Adria reçoit les relevés ERP via le protocole EBICS (format MT940/CAMT053) et les rapproche avec les mouvements réels du CBS.
              </span>
            </div>
            
            {/* Filter Zone */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #DDE3EF',
              borderRadius: 8,
              padding: '12px 16px',
              marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Compte *</label>
                  <select
                    value={analysisScope.selectedAccount}
                    onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                    style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 280 }}
                  >
                    <option value="ALL">Tous les comptes</option>
                    {userComptes.map(c => (
                      <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Statut</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option value="ALL">Tous</option>
                    <option value="RAPPROCHE">Rapproché</option>
                    <option value="NON_RAPPROCHE">Non rapproché</option>
                    <option value="ANOMALIE">Anomalie</option>
                  </select>
                </div>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Search size={14} />
                  Rechercher
                </button>
              </div>
            </div>
            
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 20 }}>
              <div style={{ background: '#DCFCE7', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#16A34A' }}>{rapproches}</div>
                <div style={{ fontSize: 11, color: '#15803D' }}>Rapprochés</div>
              </div>
              <div style={{ background: '#FEF3C7', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#D97706' }}>{nonRapproches}</div>
                <div style={{ fontSize: 11, color: '#B45309' }}>Non rapprochés</div>
              </div>
              <div style={{ background: '#FEE2E2', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#DC2626' }}>{anomalies}</div>
                <div style={{ fontSize: 11, color: '#B91C1C' }}>Anomalies</div>
              </div>
              <div style={{ background: '#F1F5F9', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#64748B' }}>0</div>
                <div style={{ fontSize: 11, color: '#475569' }}>En attente</div>
              </div>
              <div style={{ background: '#EEF3FC', borderRadius: 8, padding: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#3B6FD4' }}>{tauxRapprochement}%</div>
                <div style={{ fontSize: 11, color: '#1E40AF' }}>Taux rapprochement</div>
              </div>
            </div>
            
            {/* Two columns */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              {/* Left - ERP Operations */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 16,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 12 }}>
                  Opérations e-banking / ERP
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {filteredFlux.slice(0, 5).map(f => (
                    <div key={f.id} style={{
                      padding: 12,
                      border: '1px solid #DDE3EF',
                      borderRadius: 8,
                      cursor: 'pointer'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{f.reference}</span>
                        <StatusBadge type="source" value={f.source} />
                      </div>
                      <div style={{ fontSize: 12, color: '#64748B' }}>{f.contrepartie}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{f.montant.toLocaleString('fr-FR')} {f.devise}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Right - CBS Movements */}
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 16,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 12 }}>
                  Mouvements CBS (Relevé officiel)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {rapprochementMouvements.slice(0, 5).map(m => (
                    <div key={m.id} style={{
                      padding: 12,
                      border: `2px solid ${m.statut_rapprochement === 'RAPPROCHE' ? '#16A34A' : m.statut_rapprochement === 'ANOMALIE' ? '#DC2626' : '#DDE3EF'}`,
                      borderRadius: 8,
                      cursor: 'pointer'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{m.libelle}</span>
                        <span style={{
                          padding: '2px 6px',
                          borderRadius: 4,
                          fontSize: 10,
                          fontWeight: 600,
                          background: m.statut_rapprochement === 'RAPPROCHE' ? '#DCFCE7' : m.statut_rapprochement === 'ANOMALIE' ? '#FEE2E2' : '#FEF3C7',
                          color: m.statut_rapprochement === 'RAPPROCHE' ? '#16A34A' : m.statut_rapprochement === 'ANOMALIE' ? '#DC2626' : '#D97706'
                        }}>
                          {m.statut_rapprochement}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: '#64748B' }}>{m.contrepartie}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, color: m.sens === 'DEBIT' ? '#DC2626' : '#16A34A' }}>
                        {m.sens === 'DEBIT' ? '-' : '+'}{m.montant.toLocaleString('fr-FR')} MAD
                      </div>
                      {m.anomalie && (
                        <div style={{ fontSize: 11, color: '#DC2626', marginTop: 4, background: '#FEE2E2', padding: '4px 8px', borderRadius: 4 }}>
                          {m.anomalie}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Anomalies section */}
            {anomalies > 0 && (
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#DC2626', marginBottom: 12 }}>
                  Anomalies détectées
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#FEE2E2' }}>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#B91C1C' }}>Référence</th>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#B91C1C' }}>Type anomalie</th>
                      <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#B91C1C' }}>Montant ERP</th>
                      <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#B91C1C' }}>Montant CBS</th>
                      <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 11, color: '#B91C1C' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rapprochementMouvements.filter(m => m.statut_rapprochement === 'ANOMALIE').map(m => (
                      <tr key={m.id} style={{ borderBottom: '1px solid #FEE2E2' }}>
                        <td style={{ padding: '10px 12px', fontSize: 13 }}>{m.reference}</td>
                        <td style={{ padding: '10px 12px', fontSize: 12, color: '#DC2626' }}>{m.anomalie}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>—</td>
                        <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>{m.montant.toLocaleString('fr-FR')} MAD</td>
                        <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                          <button style={{ background: 'none', border: 'none', color: '#3B6FD4', cursor: 'pointer', fontSize: 12 }}>Justifier</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      
      // ============== MULTI-DEVISES ==============
      case 'multidevises':
        if (!isModuleActive('multidevises')) {
          return (
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 60,
              textAlign: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <Lock size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
              <div style={{ fontSize: 16, color: '#1B2E5E', fontWeight: 600, marginBottom: 8 }}>Module non activé</div>
              <div style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>Le module Multi-devises n&apos;est pas activé pour votre entreprise.</div>
              <button onClick={() => navigate('dashboard', ['Trésorerie', 'Tableau de bord'])} style={{ padding: '8px 16px', background: 'none', border: 'none', color: '#3B6FD4', fontSize: 13, cursor: 'pointer' }}>
                Retour au tableau de bord
              </button>
            </div>
          )
        }
        
        // Calculate MAD equivalent for each account
        const comptesMAD = userComptes.map(c => {
          const taux = c.devise === 'MAD' ? 1 : (MOCK_TAUX.find(t => t.devise === c.devise)?.taux_achat || 1)
          return { ...c, solde_mad: c.solde * taux }
        })
        
        return (
          <div>
            {/* FX Rate Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
              {MOCK_TAUX.map(t => (
                <div key={t.devise} style={{
                  background: '#FFFFFF',
                  borderRadius: 10,
                  padding: 16,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: '#1B2E5E' }}>{t.devise}/MAD</span>
                    <span style={{ 
                      fontSize: 12, 
                      fontWeight: 600, 
                      color: t.variation_24h >= 0 ? '#16A34A' : '#DC2626',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2
                    }}>
                      {t.variation_24h >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {t.variation_24h >= 0 ? '+' : ''}{t.variation_24h.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#1E293B', marginBottom: 8 }}>
                    {t.taux_achat.toFixed(2)}
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#64748B' }}>
                    <span>Achat: {t.taux_achat.toFixed(2)}</span>
                    <span>Vente: {t.taux_vente.toFixed(2)}</span>
                  </div>
                  <ResponsiveContainer width="100%" height={40}>
                    <LineChart data={t.historique_7j.map((v, i) => ({ day: i, value: v }))}>
                      <Line type="monotone" dataKey="value" stroke={t.variation_24h >= 0 ? '#16A34A' : '#DC2626'} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ))}
            </div>
            
            {/* Exposure Chart */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginBottom: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B' }}>
                  Exposition du portefeuille par compte (équivalent MAD)
                </div>
                <div style={{ fontSize: 12, color: '#64748B' }}>
                  Chaque barre représente le solde converti en MAD au taux achat
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={comptesMAD} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={v => `${(v/1000000).toFixed(1)}M`} />
                  <YAxis dataKey="type" type="category" tick={{ fontSize: 10, fill: '#64748B' }} width={120} />
                  <Tooltip formatter={(value: number) => [value.toLocaleString('fr-FR') + ' MAD', 'Équivalent MAD']} />
                  <Legend />
                  <Bar dataKey="solde_mad" name="Équivalent MAD" fill="#3B6FD4" />
                  <ReferenceLine x={300000} stroke="#DC2626" strokeDasharray="3 3" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            {/* Payment Simulator */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 16 }}>
                Simulateur de paiement
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Type</label>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                      <input type="radio" name="paymentType" defaultChecked />
                      Paiement (décaissement)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                      <input type="radio" name="paymentType" />
                      Encaissement
                    </label>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Montant</label>
                  <input type="number" defaultValue={10000} style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, width: 120 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Devise</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option>EUR</option>
                    <option>USD</option>
                    <option>GBP</option>
                  </select>
                </div>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer'
                }}>
                  Analyser
                </button>
              </div>
              
              {/* Simulation results */}
              <div style={{ background: '#F8FAFC', borderRadius: 8, padding: 16 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Compte</th>
                      <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Devise</th>
                      <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#64748B' }}>Solde actuel</th>
                      <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#64748B' }}>Conversion</th>
                      <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 11, color: '#64748B' }}>Recommandation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userComptes.filter(c => c.devise !== 'MAD').map((c, i) => (
                      <tr key={c.id} style={{ background: i === 0 ? '#DCFCE7' : 'transparent' }}>
                        <td style={{ padding: '10px 12px', fontSize: 13 }}>{c.account_number.slice(-8)}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13 }}>{c.devise}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>{c.solde.toLocaleString('fr-FR')}</td>
                        <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>Direct</td>
                        <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                          {i === 0 && <span style={{ color: '#16A34A', fontWeight: 600 }}>Recommandé</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )
      
      // ============== INTERFACE ERP/EBICS ==============
      case 'erp':
        return (
          <div>
            {/* Architecture diagram */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginBottom: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1E293B', marginBottom: 4 }}>
                Architecture de communication EBICS
              </div>
              <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>
                Flux de données sécurisé entre votre ERP et le Core Banking System
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '20px 0' }}>
                {[
                  { name: 'ERP', sub: 'Sage X3 / SAP', status: 'ok' },
                  { name: 'EBICS Gateway', sub: 'Sécurisé', status: 'ok' },
                  { name: 'Adria Middleware', sub: 'Trésorerie', status: 'ok' },
                  { name: 'CBS Banque', sub: 'CoreBank', status: 'ok' }
                ].map((box, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      background: '#F8FAFC',
                      border: '2px solid #DDE3EF',
                      borderRadius: 8,
                      padding: 16,
                      textAlign: 'center',
                      minWidth: 120
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#1B2E5E' }}>{box.name}</div>
                      <div style={{ fontSize: 11, color: '#64748B' }}>{box.sub}</div>
                      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#16A34A' }} />
                        <span style={{ fontSize: 10, color: '#16A34A' }}>Opérationnel</span>
                      </div>
                    </div>
                    {i < 3 && (
                      <div style={{ color: '#3B6FD4' }}>
                        <ArrowUpRight size={24} style={{ transform: 'rotate(45deg)' }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ background: '#EEF3FC', padding: '8px 12px', borderRadius: 6, fontSize: 11, color: '#1B2E5E' }}>
                  <Lock size={12} style={{ display: 'inline', marginRight: 4 }} />
                  EBICS H004/H005 — Protocole bancaire sécurisé
                </div>
                <div style={{ background: '#EEF3FC', padding: '8px 12px', borderRadius: 6, fontSize: 11, color: '#1B2E5E' }}>
                  <FileText size={12} style={{ display: 'inline', marginRight: 4 }} />
                  MT940/CAMT053 — Standards ISO relevés bancaires
                </div>
                <div style={{ background: '#EEF3FC', padding: '8px 12px', borderRadius: 6, fontSize: 11, color: '#1B2E5E' }}>
                  <RefreshCw size={12} style={{ display: 'inline', marginRight: 4 }} />
                  Adria Middleware — Transformation et validation
                </div>
              </div>
            </div>
            
            {/* Connection status */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 16 }}>Configuration</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Host CBS</span>
                    <span style={{ fontSize: 13, color: '#1E293B' }}>cbs.creditagricole.ma</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Port</span>
                    <span style={{ fontSize: 13, color: '#1E293B' }}>443</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Protocole</span>
                    <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#1B2E5E', color: '#FFFFFF' }}>EBICS H004</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Format</span>
                    <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#F1F5F9', color: '#64748B' }}>MT940</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Certificat client</span>
                    <span style={{ padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, background: '#DCFCE7', color: '#16A34A' }}>Valide (15/01/2026)</span>
                  </div>
                </div>
              </div>
              
              <div style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 16 }}>Santé temps réel</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Statut</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#16A34A' }} />
                      <span style={{ fontSize: 13, color: '#16A34A', fontWeight: 500 }}>Connecté</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Dernière synchro</span>
                    <span style={{ fontSize: 13, color: '#1E293B' }}>Aujourd&apos;hui à 08:14</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Uptime 30j</span>
                    <span style={{ fontSize: 13, color: '#1E293B' }}>99.8%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, color: '#64748B' }}>Temps réponse</span>
                    <span style={{ fontSize: 13, color: '#1E293B' }}>342ms</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                  <button
                    onClick={() => addToast('Connexion EBICS active — Ping: 32ms — Certificat valide')}
                    style={{
                      flex: 1,
                      height: 34,
                      background: '#1B2E5E',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: 6,
                      fontSize: 12,
                      cursor: 'pointer'
                    }}
                  >
                    Tester la connexion
                  </button>
                  <button
                    onClick={() => addToast('24 enregistrements importés')}
                    style={{
                      flex: 1,
                      height: 34,
                      background: '#FFFFFF',
                      color: '#1B2E5E',
                      border: '1px solid #1B2E5E',
                      borderRadius: 6,
                      fontSize: 12,
                      cursor: 'pointer'
                    }}
                  >
                    Resynchroniser
                  </button>
                </div>
              </div>
            </div>
            
            {/* Import zone */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginBottom: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 16 }}>Import manuel</div>
              <div style={{
                border: '2px dashed #DDE3EF',
                borderRadius: 8,
                padding: 32,
                textAlign: 'center',
                background: '#FAFBFF'
              }}>
                <Upload size={32} color="#94A3B8" style={{ marginBottom: 12 }} />
                <div style={{ fontSize: 13, color: '#64748B', marginBottom: 8 }}>
                  Glissez votre fichier MT940 ou CAMT053 ici
                </div>
                <button style={{
                  padding: '8px 16px',
                  background: '#FFFFFF',
                  color: '#1B2E5E',
                  border: '1px solid #1B2E5E',
                  borderRadius: 6,
                  fontSize: 12,
                  cursor: 'pointer'
                }}>
                  Parcourir les fichiers
                </button>
              </div>
            </div>
            
            {/* Sync history */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 16 }}>Historique des synchronisations</div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9' }}>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Date</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Heure</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Source CBS</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Format</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#64748B' }}>Enregistrements</th>
                    <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 11, color: '#64748B' }}>Durée (ms)</th>
                    <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: '#64748B' }}>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {cbsSyncs.map(s => (
                    <tr key={s.id} style={{ borderBottom: '1px solid #DDE3EF' }}>
                      <td style={{ padding: '10px 12px', fontSize: 13 }}>{s.date}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13 }}>{s.heure}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13 }}>{s.source}</td>
                      <td style={{ padding: '10px 12px' }}>
                        <span style={{ padding: '2px 6px', borderRadius: 4, fontSize: 10, fontWeight: 600, background: '#F1F5F9', color: '#64748B' }}>
                          {s.format}
                        </span>
                      </td>
                      <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>{s.nb_enregistrements}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'right' }}>{s.duree_ms}</td>
                      <td style={{ padding: '10px 12px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: s.statut === 'SUCCES' ? '#DCFCE7' : s.statut === 'ERREUR' ? '#FEE2E2' : '#FEF3C7',
                          color: s.statut === 'SUCCES' ? '#16A34A' : s.statut === 'ERREUR' ? '#DC2626' : '#D97706'
                        }}>
                          {s.statut}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      
      // ============== REPORTING ==============
      case 'reporting':
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <select
                value={analysisScope.selectedAccount}
                onChange={e => setAnalysisScope(p => ({ ...p, selectedAccount: e.target.value }))}
                style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 300 }}
              >
                <option value="ALL">Tous les comptes</option>
                {userComptes.map(c => (
                  <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                ))}
              </select>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { title: 'Position de trésorerie quotidienne', desc: 'Soldes et flux du jour', icon: LayoutDashboard },
                { title: 'Rapport de rapprochement', desc: 'Rapprochés vs anomalies', icon: RefreshCw },
                { title: 'Flux déclarés', desc: 'Liste complète filtrée', icon: FileText },
                { title: 'Prévision de trésorerie', desc: 'Scénarios et graphiques', icon: TrendingUp },
                { title: 'Analyse par catégorie', desc: 'Répartition enc/déc', icon: BarChart2 },
                { title: 'Exposition multi-devises', desc: 'Positions de change', icon: Globe },
              ].map((report, i) => {
                const Icon = report.icon
                return (
                  <div key={i} style={{
                    background: '#FFFFFF',
                    borderRadius: 10,
                    padding: 20,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: '#EEF3FC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={20} color="#3B6FD4" />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B' }}>{report.title}</div>
                        <div style={{ fontSize: 12, color: '#64748B' }}>{report.desc}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleExport(`report_${i}`, `${report.title.toLowerCase().replace(/ /g, '_')}.csv`, 'Données rapport')}
                        style={{
                          flex: 1,
                          height: 32,
                          background: '#FFFFFF',
                          color: '#1B2E5E',
                          border: '1px solid #1B2E5E',
                          borderRadius: 6,
                          fontSize: 12,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4
                        }}
                      >
                        <Download size={12} />
                        Excel
                      </button>
                      <button
                        onClick={() => addToast(`Rapport ${report.title} exporté en PDF`)}
                        style={{
                          flex: 1,
                          height: 32,
                          background: '#FFFFFF',
                          color: '#1B2E5E',
                          border: '1px solid #1B2E5E',
                          borderRadius: 6,
                          fontSize: 12,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4
                        }}
                      >
                        <FileText size={12} />
                        PDF
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {/* Custom report generator */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              marginTop: 24,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 16 }}>
                Générateur de rapport personnalisé
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Type de rapport</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 200 }}>
                    <option>Position de trésorerie</option>
                    <option>Flux déclarés</option>
                    <option>Rapprochement</option>
                    <option>Prévision</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Période du</label>
                  <input type="date" style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Au</label>
                  <input type="date" style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Format</label>
                  <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option>PDF</option>
                    <option>Excel</option>
                  </select>
                </div>
                <button
                  onClick={() => addToast('Rapport personnalisé généré avec succès')}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#1B2E5E',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Générer
                </button>
              </div>
            </div>
          </div>
        )
      
      // ============== PARAMETRAGE (ADMIN_CLIENT) ==============
      case 'parametrage':
        return (
          <div>
            {/* Tabs */}
            <div style={{ borderBottom: '2px solid #DDE3EF', marginBottom: 24 }}>
              <div style={{ display: 'flex', gap: 0 }}>
                {['Utilisateurs', 'Groupes & Permissions', 'Modules', 'Alertes & Seuils'].map((tab, i) => (
                  <button
                    key={tab}
                    style={{
                      padding: '10px 16px',
                      background: 'none',
                      border: 'none',
                      borderBottom: i === 0 ? '2px solid #1B2E5E' : '2px solid transparent',
                      marginBottom: -2,
                      color: i === 0 ? '#1B2E5E' : '#64748B',
                      fontWeight: i === 0 ? 600 : 500,
                      fontSize: 13,
                      cursor: 'pointer'
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Users table */}
            <div style={{
              background: '#F8FAFC',
              border: '1px solid #DDE3EF',
              borderRadius: 8,
              padding: '12px 16px',
              marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: 11, color: '#64748B', marginBottom: 4 }}>Rechercher</label>
                  <input type="text" placeholder="Nom ou email..." style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <button style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <Plus size={14} />
                  Ajouter
                </button>
              </div>
            </div>
            
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              overflow: 'hidden'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F1F5F9', height: 40 }}>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Nom</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Email</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Rôle</th>
                    <th style={{ padding: '0 12px', textAlign: 'left', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>Statut</th>
                    <th style={{ padding: '0 12px', textAlign: 'center', fontSize: 11.5, color: '#64748B', fontWeight: 600, textTransform: 'uppercase', width: 80 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.filter(u => u.entreprise_id === currentUser.entreprise_id).map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid #DDE3EF', height: 44 }}>
                      <td style={{ padding: '0 12px', fontSize: 13, fontWeight: 500 }}>{u.nom}</td>
                      <td style={{ padding: '0 12px', fontSize: 13, color: '#64748B' }}>{u.email}</td>
                      <td style={{ padding: '0 12px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: ROLE_COLORS[u.role],
                          color: '#FFFFFF'
                        }}>
                          {u.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td style={{ padding: '0 12px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          background: '#DCFCE7',
                          color: '#16A34A'
                        }}>
                          Actif
                        </span>
                      </td>
                      <td style={{ padding: '0 12px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                          <button style={{ width: 28, height: 28, border: 'none', borderRadius: 6, background: 'transparent', cursor: 'pointer' }}>
                            <Edit size={16} color="#64748B" />
                          </button>
                          <button style={{ width: 28, height: 28, border: 'none', borderRadius: 6, background: 'transparent', cursor: 'pointer' }}>
                            <Trash2 size={16} color="#DC2626" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      
      // ============== PARAMETRAGE CBS (ADMIN_BANQUE) ==============
      case 'parametrage_cbs':
        return (
          <div>
            {/* Tabs */}
            <div style={{ borderBottom: '2px solid #DDE3EF', marginBottom: 24 }}>
              <div style={{ display: 'flex', gap: 0 }}>
                {['Connexion EBICS', 'Flux de données', 'Accès entreprises', 'Paramètres globaux'].map((tab, i) => (
                  <button
                    key={tab}
                    style={{
                      padding: '10px 16px',
                      background: 'none',
                      border: 'none',
                      borderBottom: i === 0 ? '2px solid #1B2E5E' : '2px solid transparent',
                      marginBottom: -2,
                      color: i === 0 ? '#1B2E5E' : '#64748B',
                      fontWeight: i === 0 ? 600 : 500,
                      fontSize: 13,
                      cursor: 'pointer'
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            {/* EBICS Configuration */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: 20,
              boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B', marginBottom: 20 }}>Configuration EBICS</div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Host CBS</label>
                  <input type="text" defaultValue="cbs.creditagricole.ma" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Port</label>
                  <input type="text" defaultValue="443" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Protocole</label>
                  <select style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option>EBICS H004</option>
                    <option>EBICS H005</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Format relevés</label>
                  <select style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                    <option>MT940</option>
                    <option>CAMT053</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Timeout (ms)</label>
                  <input type="number" defaultValue="30000" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Certificat client</label>
                  <button style={{
                    width: '100%',
                    height: 34,
                    background: '#FFFFFF',
                    color: '#1B2E5E',
                    border: '1px solid #DDE3EF',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}>
                    Télécharger le certificat
                  </button>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => addToast('CBS actif — Host: cbs.creditagricole.ma — Ping: 32ms')}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#1B2E5E',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Tester la connexion
                </button>
                <button
                  onClick={() => addToast('Configuration CBS enregistrée')}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#FFFFFF',
                    color: '#1B2E5E',
                    border: '1px solid #1B2E5E',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Enregistrer la configuration
                </button>
              </div>
            </div>
          </div>
        )
      
      // ============== REPORTING BANQUE ==============
      case 'reporting_banque':
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <select style={{ height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, minWidth: 300 }}>
                <option value="ALL">Toutes les entreprises</option>
                {entreprises.map(e => (
                  <option key={e.id} value={e.id}>{e.nom} ({e.client_code})</option>
                ))}
              </select>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              {[
                { title: 'Rapport consolidé multi-clients', desc: 'Vue globale de tous les clients', icon: Building2 },
                { title: 'Alertes et incidents', desc: 'Synthèse des situations critiques', icon: AlertTriangle },
                { title: 'Activité transactionnelle', desc: 'Volume et tendances', icon: BarChart2 },
                { title: 'Performance rapprochement', desc: 'Taux et délais', icon: RefreshCw },
              ].map((report, i) => {
                const Icon = report.icon
                return (
                  <div key={i} style={{
                    background: '#FFFFFF',
                    borderRadius: 10,
                    padding: 20,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: '#EEF3FC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={20} color="#3B6FD4" />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#1E293B' }}>{report.title}</div>
                        <div style={{ fontSize: 12, color: '#64748B' }}>{report.desc}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleExport(`bank_report_${i}`, `rapport_banque_${i}.csv`, 'Données rapport banque')}
                        style={{
                          flex: 1,
                          height: 32,
                          background: '#FFFFFF',
                          color: '#1B2E5E',
                          border: '1px solid #1B2E5E',
                          borderRadius: 6,
                          fontSize: 12,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4
                        }}
                      >
                        <Download size={12} />
                        Excel
                      </button>
                      <button
                        onClick={() => addToast(`Rapport ${report.title} exporté en PDF`)}
                        style={{
                          flex: 1,
                          height: 32,
                          background: '#FFFFFF',
                          color: '#1B2E5E',
                          border: '1px solid #1B2E5E',
                          borderRadius: 6,
                          fontSize: 12,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 4
                        }}
                      >
                        <FileText size={12} />
                        PDF
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      
      // ============== DEFAULT ==============
      default:
        return (
          <div style={{
            background: '#FFFFFF',
            borderRadius: 10,
            padding: 60,
            textAlign: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.07)'
          }}>
            <Lock size={48} color="#94A3B8" style={{ marginBottom: 16 }} />
            <div style={{ fontSize: 16, color: '#1B2E5E', fontWeight: 600, marginBottom: 8 }}>
              Page en cours de développement
            </div>
            <div style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>
              Cette fonctionnalité sera bientôt disponible.
            </div>
            <button
              onClick={() => navigate(isClientRole ? 'dashboard' : 'dashboard_banque', isClientRole ? ['Trésorerie', 'Tableau de bord'] : ['Banque', 'Tableau de bord'])}
              style={{
                padding: '8px 16px',
                background: 'none',
                border: 'none',
                color: '#3B6FD4',
                fontSize: 13,
                cursor: 'pointer'
              }}
            >
              Retour au tableau de bord
            </button>
          </div>
        )
    }
  }
  
  return (
    <div style={{
      minHeight: '100vh',
      background: '#F4F6FB',
      display: 'flex',
      fontFamily: '"DM Sans", system-ui, sans-serif'
    }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarCollapsed ? 56 : 230,
        background: '#111E3F',
        transition: 'width 0.2s ease',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Logo */}
        <div style={{
          padding: sidebarCollapsed ? '16px 8px' : '16px',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          {!sidebarCollapsed && (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>ADRIA</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Trésorerie</div>
            </>
          )}
        </div>
        
        {/* Menu items */}
        <nav style={{ flex: 1, padding: '8px 0' }}>
          {menuItems.map(item => {
            if (item.condition && !item.condition()) return null
            const Icon = item.icon
            const isActive = activePage === item.page
            
            return (
              <button
                key={item.page}
                onClick={() => navigate(item.page, item.crumbs)}
                style={{
                  width: '100%',
                  padding: sidebarCollapsed ? '10px' : '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: isActive ? '#3B6FD4' : 'transparent',
                  border: 'none',
                  borderLeft: isActive ? '3px solid #7EB3FF' : '3px solid transparent',
                  color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.7)',
                  cursor: 'pointer',
                  fontSize: 13,
                  textAlign: 'left',
                  justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
                }}
              >
                <Icon size={18} />
                {!sidebarCollapsed && item.label}
              </button>
            )
          })}
        </nav>
        
        {/* Logout */}
        <button
          onClick={() => {
            setCurrentUser(null)
            setActivePage('dashboard')
          }}
          style={{
            padding: sidebarCollapsed ? '16px' : '16px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'none',
            border: 'none',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer',
            fontSize: 13,
            justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
          }}
        >
          <LogOut size={18} />
          {!sidebarCollapsed && 'Se déconnecter'}
        </button>
      </aside>
      
      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <header style={{
          height: 52,
          background: '#FFFFFF',
          borderBottom: '1px solid #DDE3EF',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 16
        }}>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
          >
            <Menu size={20} />
          </button>
          
          <div style={{ fontSize: 12, color: '#64748B' }}>
            {breadcrumb.join(' › ')}
          </div>
          
          <div style={{ flex: 1 }} />
          
          <button
            onClick={() => {
              navigate('alertes', ['Trésorerie', 'Alertes'])
              setUnreadCount(0)
            }}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#64748B'
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: '#DC2626',
                color: '#FFFFFF',
                fontSize: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {unreadCount}
              </span>
            )}
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#1B2E5E',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 600
            }}>
              {currentUser.nom.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div style={{ fontSize: 13, color: '#1E293B' }}>{currentUser.nom}</div>
              <span style={{
                fontSize: 10,
                padding: '1px 6px',
                borderRadius: 3,
                background: ROLE_COLORS[currentUser.role],
                color: '#FFFFFF'
              }}>
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main style={{ flex: 1, padding: 24, overflow: 'auto' }}>
          {/* Page title */}
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1B2E5E', margin: 0 }}>
              {breadcrumb[breadcrumb.length - 1]}
            </h1>
          </div>
          
          {renderPageContent()}
        </main>
      </div>
      
      {/* Toast container */}
      <div style={{
        position: 'fixed',
        top: 16,
        right: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 1000
      }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              padding: '12px 16px',
              borderRadius: 8,
              background: toast.type === 'success' ? '#DCFCE7' : toast.type === 'error' ? '#FEE2E2' : '#EEF3FC',
              color: toast.type === 'success' ? '#16A34A' : toast.type === 'error' ? '#DC2626' : '#3B6FD4',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              animation: 'slideIn 0.3s ease'
            }}
          >
            {toast.type === 'success' && <CheckCircle size={16} />}
            {toast.type === 'error' && <AlertTriangle size={16} />}
            {toast.msg}
          </div>
        ))}
      </div>
      
      {/* Confirm Modal */}
      {modal.open && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(2px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}
        onClick={() => setModal(p => ({ ...p, open: false }))}
        >
          <div
            style={{
              width: 400,
              background: '#FFFFFF',
              borderRadius: 12,
              padding: 24,
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1E293B', marginBottom: 12 }}>
              {modal.title}
            </h3>
            <p style={{ fontSize: 13.5, color: '#64748B', marginBottom: 24 }}>
              {modal.message}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button
                onClick={() => setModal(p => ({ ...p, open: false }))}
                style={{
                  height: 34,
                  padding: '0 16px',
                  background: '#FFFFFF',
                  color: '#1B2E5E',
                  border: '1px solid #1B2E5E',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                Annuler
              </button>
              <button
                onClick={modal.onConfirm}
                style={{
                  height: 34,
                  padding: '0 16px',
                  background: modal.danger ? '#DC2626' : '#1B2E5E',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Drawer */}
      {drawer.open && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          zIndex: 1000
        }}
        onClick={() => setDrawer(p => ({ ...p, open: false }))}
        >
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: 420,
              background: '#FFFFFF',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid #DDE3EF',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#1E293B', margin: 0 }}>
                {drawer.mode === 'view' ? 'Détails du flux' : drawer.mode === 'create' ? 'Ajouter un flux' : 'Modifier le flux'}
              </h3>
              <button
                onClick={() => setDrawer(p => ({ ...p, open: false }))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Drawer body */}
            <div style={{ flex: 1, padding: 20, overflow: 'auto' }}>
              {drawer.mode === 'view' && drawer.data && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Référence</div>
                    <div style={{ fontSize: 14, color: '#1E293B' }}>{drawer.data.reference}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Compte</div>
                    <div style={{ fontSize: 14, color: '#1E293B' }}>{drawer.data.account_number}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Source</div>
                    <StatusBadge type="source" value={drawer.data.source} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Certitude</div>
                    <StatusBadge type="certitude" value={drawer.data.certitude} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Sens</div>
                    <StatusBadge type="sens" value={drawer.data.sens} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Contrepartie</div>
                    <div style={{ fontSize: 14, color: '#1E293B' }}>{drawer.data.contrepartie}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Montant</div>
                    <div style={{ fontSize: 14, color: '#1E293B', fontWeight: 600 }}>{drawer.data.montant.toLocaleString('fr-FR')} {drawer.data.devise}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Date prévisionnelle</div>
                    <div style={{ fontSize: 14, color: '#1E293B' }}>{new Date(drawer.data.date_previsionnelle).toLocaleDateString('fr-FR')}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Statut</div>
                    <StatusBadge type="statut" value={drawer.data.statut} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748B', marginBottom: 4 }}>Catégorie</div>
                    <div style={{ fontSize: 14, color: '#1E293B' }}>{drawer.data.categorie}</div>
                  </div>
                </div>
              )}
              
              {drawer.mode === 'create' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Compte *</label>
                    <select style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                      {userComptes.map(c => (
                        <option key={c.id} value={c.account_number}>{c.account_number} | {c.banque} | {c.devise}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Devise</label>
                      <input type="text" value="MAD" disabled style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, background: '#F8FAFC' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Source</label>
                      <input type="text" value="MANUEL" disabled style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13, background: '#F8FAFC' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Sens *</label>
                    <div style={{ display: 'flex', gap: 16 }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <input type="radio" name="sens" value="ENCAISSEMENT" defaultChecked />
                        Encaissement
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                        <input type="radio" name="sens" value="DECAISSEMENT" />
                        Décaissement
                      </label>
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Contrepartie *</label>
                    <input type="text" placeholder="Nom du bénéficiaire ou émetteur" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Montant *</label>
                    <input type="number" placeholder="0.00" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Date prévisionnelle *</label>
                    <input type="date" style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Certitude *</label>
                    <select style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                      <option value="CONFIRME">Confirmé (Probabilité &gt; 90%)</option>
                      <option value="PROBABLE">Probable (Probabilité 60-90%)</option>
                      <option value="INCERTAIN">Incertain (Probabilité &lt; 60%)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Catégorie (suggestion)</label>
                    <select style={{ width: '100%', height: 34, border: '1px solid #DDE3EF', borderRadius: 6, padding: '0 12px', fontSize: 13 }}>
                      <option>Ventes clients</option>
                      <option>Fournisseurs</option>
                      <option>RH - Salaires</option>
                      <option>Charges sociales</option>
                      <option>Fiscalité</option>
                      <option>Immobilier</option>
                      <option>Charges fixes</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#64748B', marginBottom: 6 }}>Notes</label>
                    <textarea rows={3} placeholder="Informations complémentaires..." style={{ width: '100%', border: '1px solid #DDE3EF', borderRadius: 6, padding: '8px 12px', fontSize: 13, resize: 'none' }} />
                  </div>
                </div>
              )}
            </div>
            
            {/* Drawer footer */}
            {drawer.mode === 'create' && (
              <div style={{
                padding: '16px 20px',
                borderTop: '1px solid #DDE3EF',
                display: 'flex',
                gap: 12,
                justifyContent: 'flex-end'
              }}>
                <button
                  onClick={() => {
                    addToast('Brouillon enregistré')
                    setDrawer(p => ({ ...p, open: false }))
                  }}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#FFFFFF',
                    color: '#1B2E5E',
                    border: '1px solid #1B2E5E',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Enregistrer brouillon
                </button>
                <button
                  onClick={() => {
                    addToast('Flux soumis pour validation')
                    setDrawer(p => ({ ...p, open: false }))
                  }}
                  style={{
                    height: 34,
                    padding: '0 16px',
                    background: '#1B2E5E',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  Soumettre pour validation
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
