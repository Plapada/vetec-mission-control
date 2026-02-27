'use client';

import { Cable, ShoppingCart, CreditCard, MessageSquare, Database, Webhook, BarChart3 } from 'lucide-react';

const CONNECTIONS = [
    { name: 'Bling ERP', desc: 'Gestão fiscal, notas, estoque', status: 'active', icon: BarChart3, color: 'green' },
    { name: 'Nuvemshop', desc: 'Loja virtual de malas', status: 'active', icon: ShoppingCart, color: 'green' },
    { name: 'WhatsApp Business API', desc: 'Atendimento MiniMax 2.5', status: 'active', icon: MessageSquare, color: 'green' },
    { name: 'Supabase', desc: 'Database, auth, real-time', status: 'active', icon: Database, color: 'green' },
    { name: 'Gateway de Pagamento', desc: 'Mercado Pago / Stripe', status: 'active', icon: CreditCard, color: 'green' },
    { name: 'Webhook Inventory', desc: 'Sync estoque → Bling', status: 'warning', icon: Webhook, color: 'orange' },
    { name: 'Shopify (Backup)', desc: 'Loja secundária', status: 'inactive', icon: ShoppingCart, color: 'red' },
    { name: 'OpenClaw Agents', desc: 'Orquestrador de agentes IA', status: 'active', icon: Cable, color: 'green' },
];

export default function ConnectionsPage() {
    return (
        <>
            <div className="page-header">
                <h1>🔌 Connections</h1>
                <p>Integrações que fazem o ecossistema funcionar</p>
            </div>

            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {CONNECTIONS.map((conn) => {
                    const Icon = conn.icon;
                    return (
                        <div key={conn.name} className="connection-card">
                            <div className="connection-icon">
                                <Icon size={22} style={{ color: conn.color === 'green' ? 'var(--brand-success)' : conn.color === 'orange' ? 'var(--brand-accent)' : 'var(--brand-danger)' }} />
                            </div>
                            <div className="connection-info">
                                <h3>{conn.name}</h3>
                                <p>{conn.desc}</p>
                            </div>
                            <span className={`status-badge ${conn.status === 'active' ? 'active' : conn.status === 'warning' ? 'warning' : 'critical'}`}>
                                <span className="pulse" />
                                {conn.status === 'active' ? 'Ativo' : conn.status === 'warning' ? 'Instável' : 'Offline'}
                            </span>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
