'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  DollarSign,
  Package,
  AlertTriangle,
  Bot,
  RefreshCw,
  FileText,
  TrendingUp,
  TrendingDown,
  Zap,
} from 'lucide-react';

import { QuickActionModal } from '@/components/QuickActionModal';

interface ActivityItem {
  id: number;
  agent_name: string;
  action: string;
  detail: string;
  category: string;
  created_at: string;
}

interface EcommerceMetric {
  total_revenue: number;
  orders_count: number;
  average_order_value: number;
  conversion_rate: number;
  carts_recovered: number;
}

const ACTION_LABELS: Record<string, string> = {
  recovered_cart: 'recuperou carrinho abandonado',
  processed_order: 'processou pedido B2B',
  customer_service: 'respondeu atendimento WhatsApp',
  expiry_alert: 'gerou alerta de validade',
  sku_categorization: 'categorizou novos SKUs',
};

const CATEGORY_COLORS: Record<string, string> = {
  ecommerce: 'orange',
  vet: 'blue',
  general: 'green',
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'agora';
  if (mins < 60) return `há ${mins} min`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `há ${hrs}h`;
  return `há ${Math.floor(hrs / 24)}d`;
}

export default function CommandCenter() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [metrics, setMetrics] = useState<EcommerceMetric | null>(null);
  const [vetAlerts, setVetAlerts] = useState(0);

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    actionType: 'sync' | 'report' | 'deliveries' | 'train' | 'statement';
  }>({
    isOpen: false,
    title: '',
    actionType: 'sync'
  });

  const openAction = (title: string, actionType: 'sync' | 'report' | 'deliveries' | 'train' | 'statement') => {
    setModalState({ isOpen: true, title, actionType });
  };

  useEffect(() => {
    // Fetch AI activity log
    supabase
      .from('ai_activity_log')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10)
      .then(({ data }) => { if (data) setActivities(data); });

    // Fetch today's ecommerce metrics
    supabase
      .from('ecommerce_metrics')
      .select('*')
      .order('date', { ascending: false })
      .limit(1)
      .then(({ data }) => { if (data?.[0]) setMetrics(data[0]); });

    // Fetch critical vet inventory alerts
    supabase
      .from('vet_inventory')
      .select('id')
      .lt('expiry_date', new Date(Date.now() + 60 * 86400000).toISOString().split('T')[0])
      .eq('status', 'active')
      .then(({ data }) => { if (data) setVetAlerts(data.length); });

    // Real-time subscription for new activities
    const channel = supabase
      .channel('activity-feed')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ai_activity_log' },
        (payload) => { setActivities((prev) => [payload.new as ActivityItem, ...prev].slice(0, 10)); }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const STATS = [
    {
      label: 'Receita Hoje',
      value: metrics ? `R$ ${metrics.total_revenue.toLocaleString('pt-BR')}` : 'R$ --',
      change: '+18.3%',
      up: true,
      color: 'blue',
      icon: DollarSign,
    },
    {
      label: 'Pedidos Enviados',
      value: metrics ? String(metrics.orders_count) : '--',
      change: '+5 vs ontem',
      up: true,
      color: 'green',
      icon: Package,
    },
    {
      label: 'Alertas Estoque',
      value: String(vetAlerts),
      change: 'validade < 60 dias',
      up: false,
      color: 'red',
      icon: AlertTriangle,
    },
    {
      label: 'Resolução IA',
      value: '94.2%',
      change: '+2.1% semana',
      up: true,
      color: 'purple',
      icon: Bot,
    },
  ];

  return (
    <>
      <div className="page-header">
        <h1>🛸 Command Center</h1>
        <p>Visão geral em tempo real do ecossistema Vetec & E-commerce</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">
                <Icon size={22} />
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              <div className={`stat-change ${stat.up ? 'up' : 'down'}`}>
                {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      <div className="two-columns">
        {/* Activity Feed — now real-time from Supabase */}
        <div className="panel">
          <div className="panel-header">
            <h2>
              <Zap size={16} />
              Atividade dos Agentes
            </h2>
            <span className="badge">LIVE</span>
          </div>
          <ul className="activity-list">
            {activities.map((item) => (
              <li key={item.id} className="activity-item">
                <div className={`activity-dot ${CATEGORY_COLORS[item.category] || 'green'}`} />
                <div>
                  <div className="activity-text">
                    <strong>{item.agent_name}</strong> {ACTION_LABELS[item.action] || item.action}
                  </div>
                  <div className="activity-text" style={{ fontSize: '12px', marginTop: '2px' }}>
                    {item.detail}
                  </div>
                  <div className="activity-time">{timeAgo(item.created_at)}</div>
                </div>
              </li>
            ))}
            {activities.length === 0 && (
              <li style={{ color: 'var(--text-muted)', fontSize: 13, padding: '20px 0', textAlign: 'center' }}>
                Carregando atividades...
              </li>
            )}
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="panel">
          <div className="panel-header">
            <h2>⚡ Ações Rápidas</h2>
          </div>
          <div className="quick-actions" style={{ flexDirection: 'column', gap: '10px' }}>
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => openAction('Extrato de Vendas', 'statement')}
            >
              <DollarSign size={16} />
              Ver Extrato de Vendas
            </button>
            <button
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => openAction('Sincronização ERP', 'sync')}
            >
              <RefreshCw size={16} />
              Sincronizar ERP Bling
            </button>
            <button
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => openAction('Relatório de Validades', 'report')}
            >
              <FileText size={16} />
              Gerar Relatório de Validade
            </button>
            <button
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => openAction('Entregas Pendentes', 'deliveries')}
            >
              <Package size={16} />
              Verificar Entregas Pendentes
            </button>
            <button
              className="btn btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => openAction('Treinamento IA', 'train')}
            >
              <Bot size={16} />
              Treinar Agentes com Novos Dados
            </button>
          </div>

          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-hover)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
              Resumo do Dia
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <strong style={{ color: 'var(--brand-success)' }}>{metrics?.orders_count ?? '--'} pedidos</strong> processados ·
              <strong style={{ color: 'var(--brand-primary)' }}> {metrics?.carts_recovered ?? '--'} carrinhos</strong> recuperados<br />
              <strong style={{ color: 'var(--brand-danger)' }}>{vetAlerts} lotes</strong> com validade &lt; 60 dias
            </div>
          </div>
        </div>
      </div>

      <QuickActionModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState(prev => ({ ...prev, isOpen: false }))}
        title={modalState.title}
        actionType={modalState.actionType}
      />
    </>
  );
}
