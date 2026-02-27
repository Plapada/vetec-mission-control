import { X, CheckCircle, AlertTriangle, FileText, Printer, Package, Bot, RefreshCw, DollarSign } from 'lucide-react';
import { useState, useEffect } from 'react';

interface QuickActionModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    actionType: 'sync' | 'report' | 'deliveries' | 'train' | 'statement';
}

export function QuickActionModal({ isOpen, onClose, title, actionType }: QuickActionModalProps) {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        if (isOpen) {
            setLoading(true);
            setTimeout(() => {
                setData(getMockData(actionType));
                setLoading(false);
            }, 1500);
        }
    }, [isOpen, actionType]);

    if (!isOpen) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content printable-modal">
                <div className="modal-header no-print">
                    <div className="modal-header-title">
                        {getIcon(actionType)}
                        <h3>{title}</h3>
                    </div>
                    <button className="modal-close" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body custom-scrollbar">
                    {loading ? (
                        <div className="loading-state no-print">
                            <div className="spinner"></div>
                            <p>Processando e reunindo dados seguros...</p>
                        </div>
                    ) : (
                        <div className="report-container">
                            {/* Printable Header */}
                            <div className="report-header">
                                <div className="report-company-info">
                                    <h2>Vetec & E-commerce</h2>
                                    <p>CNPJ: 12.345.678/0001-90</p>
                                    <p>Av. das Indústrias, 1000 - São Paulo, SP</p>
                                </div>
                                <div className="report-meta">
                                    <h1>{title.toUpperCase()}</h1>
                                    <div className="meta-grid">
                                        <div>
                                            <span className="meta-label">Data de Emissão</span>
                                            <span className="meta-value">{new Date().toLocaleDateString('pt-BR')}</span>
                                        </div>
                                        <div>
                                            <span className="meta-label">Operador</span>
                                            <span className="meta-value">Sistema Automático</span>
                                        </div>
                                        <div>
                                            <span className="meta-label">Ref</span>
                                            <span className="meta-value">#{Math.floor(100000 + Math.random() * 900000)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {renderContent(actionType, data)}
                        </div>
                    )}
                </div>

                {!loading && (
                    <div className="modal-footer no-print">
                        <button className="btn btn-primary" onClick={handlePrint}>
                            <Printer size={16} /> Imprimir Relatório
                        </button>
                        <button className="btn btn-secondary" onClick={onClose}>Fechar painel</button>
                    </div>
                )}
            </div>
        </div>
    );
}

function getIcon(type: string) {
    switch (type) {
        case 'statement': return <DollarSign size={20} color="var(--brand-primary)" />;
        case 'sync': return <RefreshCw size={20} color="var(--brand-primary)" />;
        case 'report': return <AlertTriangle size={20} color="var(--brand-danger)" />;
        case 'deliveries': return <Package size={20} color="var(--brand-accent)" />;
        case 'train': return <Bot size={20} color="var(--brand-purple)" />;
        default: return <FileText size={20} />;
    }
}

function getMockData(type: string) {
    switch (type) {
        case 'statement':
            return {
                total: 5460.50,
                transactions: [
                    { id: 'TRX-101', time: '09:12', client: 'PetShop Cão Feliz', type: 'PIX', value: 1450.00, status: 'Concluído' },
                    { id: 'TRX-102', time: '10:45', client: 'Clínica Vet Norte', type: 'Boleto', value: 890.50, status: 'Aguardando' },
                    { id: 'TRX-103', time: '11:30', client: 'Agropecuária Silva', type: 'Crédito', value: 3200.00, status: 'Concluído' },
                    { id: 'TRX-104', time: '14:20', client: 'Distribuidora Pets', type: 'PIX', value: 450.00, status: 'Cancelado' },
                    { id: 'TRX-105', time: '15:10', client: 'Vet Center Sul', type: 'PIX', value: -530.00, status: 'Estorno' },
                ]
            };
        case 'sync':
            return {
                processed: 342,
                time: '12s',
                entities: [
                    { name: 'Produtos Atualizados', count: 120, status: 'success' },
                    { name: 'Pedidos Importados', count: 45, status: 'success' },
                    { name: 'Clientes Sincronizados', count: 175, status: 'success' },
                    { name: 'Falhas de Conexão', count: 2, status: 'warning' },
                ]
            };
        case 'report':
            return {
                totalItems: 4,
                items: [
                    { sku: 'VET-VACC-001', name: 'Vacina V10 Cães 10 Doses', lot: 'LT-8842', expiry: '15/03/2026', stock: 45, risk: 'high' },
                    { sku: 'VET-ANTI-044', name: 'Antipulgas Bravecto 10-20kg', lot: 'LT-1102', expiry: '22/03/2026', stock: 12, risk: 'high' },
                    { sku: 'VET-RACA-092', name: 'Ração Premier Específica 12kg', lot: 'LT-0233', expiry: '05/04/2026', stock: 8, risk: 'medium' },
                    { sku: 'VET-MEDS-115', name: 'Antibiótico Enrofloxacino 50mg', lot: 'LT-5531', expiry: '10/05/2026', stock: 50, risk: 'low' },
                ]
            };
        case 'deliveries':
            return {
                pending: 24,
                routes: [
                    { order: 'PED-9982', dest: 'São Paulo, SP', carrier: 'JadLog', status: 'Em trânsito', expected: '28/02/2026' },
                    { order: 'PED-9983', dest: 'Campinas, SP', carrier: 'Correios SEDEX', status: 'Separando', expected: '01/03/2026' },
                    { order: 'PED-9984', dest: 'Curitiba, PR', carrier: 'Loggi', status: 'Atrasado', expected: '26/02/2026', alert: true },
                    { order: 'PED-9985', dest: 'Belo Horizonte, MG', carrier: 'JadLog', status: 'Em trânsito', expected: '02/03/2026' },
                ]
            };
        case 'train':
            return {
                agent: 'Orquestrador Principal',
                epochs: 50,
                loss: '0.0421',
                metrics: [
                    { name: 'Documentos Digeridos (RAG)', value: '1.240' },
                    { name: 'Novos Produtos (SKU)', value: '+45' },
                    { name: 'Interações com Clientes', value: '8.402' },
                    { name: 'Precisão de Resposta', value: '98.7%' },
                ]
            };
        default:
            return null;
    }
}

function renderContent(type: string, data: any) {
    if (type === 'statement') {
        if (!data || !data.transactions) return null;
        return (
            <div className="report-body">
                <div className="report-financial-boxes">
                    <div className="fin-box">
                        <span>Entradas</span>
                        <strong className="success">R$ 5.990,50</strong>
                    </div>
                    <div className="fin-box">
                        <span>Saídas / Estornos</span>
                        <strong className="danger">R$ -530,00</strong>
                    </div>
                    <div className="fin-box highlight">
                        <span>Saldo Líquido</span>
                        <strong>R$ {data.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
                    </div>
                </div>

                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Transação</th>
                            <th>Horário</th>
                            <th>Cliente</th>
                            <th>Método</th>
                            <th className="align-right">Valor</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.transactions.map((item: any) => (
                            <tr key={item.id}>
                                <td className="font-mono">{item.id}</td>
                                <td>{item.time}</td>
                                <td>{item.client}</td>
                                <td>{item.type}</td>
                                <td className={`align-right font-medium ${item.value < 0 ? 'text-danger' : ''}`}>
                                    R$ {item.value.toFixed(2)}
                                </td>
                                <td>
                                    <span className={`status-pill ${item.status === 'Concluído' ? 'success' : item.status === 'Cancelado' || item.status === 'Estorno' ? 'danger' : 'warning'}`}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (type === 'report') {
        if (!data || !data.items) return null;
        return (
            <div className="report-body">
                <div className="alert-banner danger">
                    <AlertTriangle size={18} />
                    <span>Atenção: Existem <strong>{data.items.filter((i: any) => i.risk === 'high').length} itens</strong> com vencimento crítico (menos de 30 dias). Ação imediata requerida.</span>
                </div>

                <table className="report-table">
                    <thead>
                        <tr>
                            <th>SKU / Produto</th>
                            <th>Lote</th>
                            <th>Data de Validade</th>
                            <th className="align-right">Estoque Disp.</th>
                            <th>Urgência</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.items.map((item: any, i: number) => (
                            <tr key={i}>
                                <td>
                                    <div className="product-cell">
                                        <span className="font-mono text-muted">{item.sku}</span>
                                        <span className="font-medium">{item.name}</span>
                                    </div>
                                </td>
                                <td className="font-mono">{item.lot}</td>
                                <td className="font-medium">{item.expiry}</td>
                                <td className="align-right">{item.stock} un</td>
                                <td>
                                    <span className={`status-pill ${item.risk === 'high' ? 'danger' : item.risk === 'medium' ? 'warning' : 'success'}`}>
                                        {item.risk === 'high' ? 'Crítico' : item.risk === 'medium' ? 'Atenção' : 'Normal'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (type === 'deliveries') {
        if (!data || !data.routes) return null;
        return (
            <div className="report-body">
                <div className="report-financial-boxes">
                    <div className="fin-box">
                        <span>Aguardando Coleta</span>
                        <strong>{data.pending} pacotes</strong>
                    </div>
                    <div className="fin-box">
                        <span>Atrasos Críticos</span>
                        <strong className="danger">{data.routes.filter((r: any) => r.alert).length} pacotes</strong>
                    </div>
                </div>

                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Pedido</th>
                            <th>Destino</th>
                            <th>Transportadora</th>
                            <th>Previsão</th>
                            <th>Status Atual</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.routes.map((r: any, i: number) => (
                            <tr key={i} className={r.alert ? 'row-alert' : ''}>
                                <td className="font-mono">{r.order}</td>
                                <td>{r.dest}</td>
                                <td>{r.carrier}</td>
                                <td className="font-medium">{r.expected}</td>
                                <td>
                                    <span className={`status-pill ${r.alert ? 'danger' : r.status === 'Separando' ? 'warning' : 'info'}`}>
                                        {r.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    if (type === 'sync') {
        if (!data || !data.entities) return null;
        return (
            <div className="report-body">
                <div className="success-banner">
                    <CheckCircle size={24} />
                    <div>
                        <h4>Sincronização ERP Concluída</h4>
                        <p>O processo levou {data.time}. Total de {data.processed} registros verificados com sistema Bling.</p>
                    </div>
                </div>

                <div className="metrics-grid">
                    {data.entities.map((ent: any, i: number) => (
                        <div key={i} className="metric-card border">
                            <span className="metric-label">{ent.name}</span>
                            <div className="metric-foot">
                                <span className="metric-value">{ent.count}</span>
                                <span className={`status-dot ${ent.status}`}></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (type === 'train') {
        if (!data || !data.metrics) return null;
        return (
            <div className="report-body">
                <div className="ai-training-banner">
                    <Bot size={32} color="var(--brand-purple)" />
                    <div>
                        <h4>Modelo de IA Atualizado ({data.agent})</h4>
                        <p>O fine-tuning foi executado com sucesso nas últimas 24 horas.</p>
                    </div>
                </div>

                <div className="report-financial-boxes">
                    <div className="fin-box">
                        <span>Épocas de Treinamento</span>
                        <strong>{data.epochs}</strong>
                    </div>
                    <div className="fin-box">
                        <span>Loss Final</span>
                        <strong className="success">{data.loss}</strong>
                    </div>
                </div>

                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Métrica de Ingestão</th>
                            <th className="align-right">Volume Processado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.metrics.map((m: any, i: number) => (
                            <tr key={i}>
                                <td className="font-medium">{m.name}</td>
                                <td className="align-right font-mono text-primary">{m.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    return null;
}
