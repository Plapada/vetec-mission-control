'use client';

import {
    DollarSign,
    ShoppingCart,
    TrendingUp,
    TrendingDown,
    BarChart3,
    Percent,
    MessageSquare,
} from 'lucide-react';

const STATS = [
    { label: 'Vendas Hoje', value: 'R$ 8.730', change: '+22.4%', up: true, color: 'orange', icon: DollarSign },
    { label: 'Ticket Médio', value: 'R$ 342', change: '+R$ 18', up: true, color: 'blue', icon: BarChart3 },
    { label: 'Taxa de Conversão', value: '4.8%', change: '+0.6%', up: true, color: 'green', icon: Percent },
    { label: 'Carrinhos Recuperados', value: '7', change: 'por MiniMax 2.5', up: true, color: 'purple', icon: ShoppingCart },
];

const PRODUCTS = [
    { name: 'Mala Executiva 20" Policarbonato', sku: 'EXE-20-PC', sales: 142, revenue: 'R$ 55.338', conversion: 7.2, badge: 'top' },
    { name: 'Kit Viagem 3 peças ABS Premium', sku: 'KIT-3P-ABS', sales: 98, revenue: 'R$ 47.040', conversion: 5.8, badge: 'top' },
    { name: 'Mala Cabine 18" Slim Fit', sku: 'CAB-18-SF', sales: 76, revenue: 'R$ 22.724', conversion: 4.3, badge: 'normal' },
    { name: 'Mochila Business Laptop 15"', sku: 'MOC-BUS-15', sales: 54, revenue: 'R$ 10.746', conversion: 3.1, badge: 'normal' },
    { name: 'Organizador de Mala Compactável', sku: 'ORG-COMP', sales: 23, revenue: 'R$ 2.047', conversion: 1.2, badge: 'low' },
    { name: 'Mala Rígida 28" Expandível', sku: 'RIG-28-EX', sales: 8, revenue: 'R$ 5.592', conversion: 0.8, badge: 'low' },
];

const CART_RECOVERY = [
    { client: 'Maria S.', product: 'Kit Viagem 3 peças', value: 'R$ 480', status: 'Recuperado', color: 'green' },
    { client: 'João P.', product: 'Mala Executiva 20"', value: 'R$ 389', status: 'Recuperado', color: 'green' },
    { client: 'Ana L.', product: 'Mochila Business', value: 'R$ 199', status: 'Em contato', color: 'orange' },
    { client: 'Carlos M.', product: 'Mala Cabine 18"', value: 'R$ 299', status: 'Aguardando', color: 'blue' },
    { client: 'Fernanda R.', product: 'Kit Viagem 3 peças', value: 'R$ 480', status: 'Perdido', color: 'red' },
];

export default function EcommercePage() {
    return (
        <>
            <div className="page-header">
                <h1>📦 E-commerce — Malas & Acessórios</h1>
                <p>Painel B2C: vendas, conversão e recuperação de carrinhos</p>
            </div>

            <div className="stats-grid">
                {STATS.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={`stat-card ${stat.color}`}>
                            <div className="stat-icon"><Icon size={22} /></div>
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
                {/* ABC Curve */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><BarChart3 size={16} /> Curva ABC — Produtos</h2>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Produto</th>
                                <th>Vendas</th>
                                <th>Receita</th>
                                <th>Conv.</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PRODUCTS.map((p) => (
                                <tr key={p.sku}>
                                    <td>
                                        <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '13px' }}>{p.name}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.sku}</div>
                                    </td>
                                    <td>{p.sales}</td>
                                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.revenue}</td>
                                    <td>
                                        <span className={`status-badge ${p.badge === 'top' ? 'active' : p.badge === 'low' ? 'critical' : 'info'}`}>
                                            {p.conversion}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Cart Recovery */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><MessageSquare size={16} /> Recuperação de Carrinhos</h2>
                        <span className="badge">MiniMax 2.5</span>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Produto</th>
                                <th>Valor</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CART_RECOVERY.map((c, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.client}</td>
                                    <td>{c.product}</td>
                                    <td>{c.value}</td>
                                    <td>
                                        <span className={`status-badge ${c.color === 'green' ? 'active' : c.color === 'red' ? 'critical' : c.color === 'orange' ? 'warning' : 'info'}`}>
                                            <span className="pulse" />
                                            {c.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
