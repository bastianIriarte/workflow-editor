import React, { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  useEdgesState,
  useNodesState,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";
import {
  Play,
  Pause,
  Trash2,
  Power,
  PowerOff,
  Zap,
  Globe,
  Link2,
  Edit3,
  GitBranch,
  Clock,
  Database,
  Users,
  Cloud,
  Mail,
  MessageCircle,
  Smartphone,
  FileJson,
  Code,
  Calculator,
  Filter,
  Repeat,
  Save,
  Upload,
  Download,
  AlertCircle
} from "lucide-react";

const NODE_TEMPLATES = {
  // Nodos Básicos
  trigger: {
    label: "Manual Trigger",
    params: {},
    icon: Zap,
    color: "#3b82f6", // blue
    bgColor: "rgba(59, 130, 246, 0.1)",
    category: "basic"
  },
  webhook: {
    label: "Webhook",
    params: { path: "/webhook", method: "POST" },
    icon: Globe,
    color: "#06b6d4", // cyan
    bgColor: "rgba(6, 182, 212, 0.1)",
    category: "basic"
  },
  http: {
    label: "HTTP Request",
    params: { url: "", method: "GET", headers: "{}" },
    icon: Link2,
    color: "#8b5cf6", // violet
    bgColor: "rgba(139, 92, 246, 0.1)",
    category: "basic"
  },
  set: {
    label: "Set Variable",
    params: { key: "", value: "" },
    icon: Edit3,
    color: "#10b981", // emerald
    bgColor: "rgba(16, 185, 129, 0.1)",
    category: "basic"
  },
  if: {
    label: "Conditional IF",
    params: { left: "", op: "equal", right: "" },
    icon: GitBranch,
    color: "#f59e0b", // amber
    bgColor: "rgba(245, 158, 11, 0.1)",
    category: "basic"
  },
  wait: {
    label: "Wait/Delay",
    params: { ms: 1000 },
    icon: Clock,
    color: "#6366f1", // indigo
    bgColor: "rgba(99, 102, 241, 0.1)",
    category: "basic"
  },
  transform: {
    label: "Transform Data",
    params: { script: "" },
    icon: Code,
    color: "#ec4899", // pink
    bgColor: "rgba(236, 72, 153, 0.1)",
    category: "basic"
  },
  filter: {
    label: "Filter Array",
    params: { array: "", condition: "" },
    icon: Filter,
    color: "#14b8a6", // teal
    bgColor: "rgba(20, 184, 166, 0.1)",
    category: "basic"
  },
  loop: {
    label: "Loop/Iterate",
    params: { array: "", itemName: "item" },
    icon: Repeat,
    color: "#a855f7", // purple
    bgColor: "rgba(168, 85, 247, 0.1)",
    category: "basic"
  },
  json: {
    label: "Parse JSON",
    params: { data: "" },
    icon: FileJson,
    color: "#84cc16", // lime
    bgColor: "rgba(132, 204, 22, 0.1)",
    category: "basic"
  },
  calculate: {
    label: "Calculate",
    params: { expression: "" },
    icon: Calculator,
    color: "#0ea5e9", // sky
    bgColor: "rgba(14, 165, 233, 0.1)",
    category: "basic"
  },

  // SAP
  sapProducts: {
    label: "SAP · Productos",
    params: { endpoint: "/sap/products", method: "GET", filters: "" },
    icon: Database,
    color: "#6366f1", // indigo
    bgColor: "rgba(99, 102, 241, 0.1)",
    category: "sap"
  },
  sapCustomers: {
    label: "SAP · Clientes",
    params: { endpoint: "/sap/customers", method: "GET", filters: "" },
    icon: Users,
    color: "#6366f1", // indigo
    bgColor: "rgba(99, 102, 241, 0.1)",
    category: "sap"
  },
  sapOrders: {
    label: "SAP · Órdenes",
    params: { endpoint: "/sap/orders", method: "GET", filters: "" },
    icon: Database,
    color: "#6366f1", // indigo
    bgColor: "rgba(99, 102, 241, 0.1)",
    category: "sap"
  },
  sapInventory: {
    label: "SAP · Inventario",
    params: { endpoint: "/sap/inventory", method: "GET" },
    icon: Database,
    color: "#6366f1", // indigo
    bgColor: "rgba(99, 102, 241, 0.1)",
    category: "sap"
  },

  // Salesforce
  salesforceUpsert: {
    label: "Salesforce · Upsert",
    params: { object: "Account", mode: "upsert", data: "{}" },
    icon: Cloud,
    color: "#0ea5e9", // sky
    bgColor: "rgba(14, 165, 233, 0.1)",
    category: "salesforce"
  },
  salesforceQuery: {
    label: "Salesforce · Query",
    params: { soql: "SELECT Id FROM Account" },
    icon: Database,
    color: "#0ea5e9", // sky
    bgColor: "rgba(14, 165, 233, 0.1)",
    category: "salesforce"
  },
  salesforceDelete: {
    label: "Salesforce · Delete",
    params: { object: "Account", recordId: "" },
    icon: Trash2,
    color: "#0ea5e9", // sky
    bgColor: "rgba(14, 165, 233, 0.1)",
    category: "salesforce"
  },

  // Comunicaciones
  sendEmail: {
    label: "Enviar Email",
    params: { to: "", subject: "", body: "", cc: "", attachments: "" },
    icon: Mail,
    color: "#10b981", // emerald
    bgColor: "rgba(16, 185, 129, 0.1)",
    category: "communication"
  },
  sendWhatsApp: {
    label: "Enviar WhatsApp",
    params: { to: "", message: "", media: "" },
    icon: MessageCircle,
    color: "#22c55e", // green
    bgColor: "rgba(34, 197, 94, 0.1)",
    category: "communication"
  },
  sendSMS: {
    label: "Enviar SMS",
    params: { to: "", message: "" },
    icon: Smartphone,
    color: "#f97316", // orange
    bgColor: "rgba(249, 115, 22, 0.1)",
    category: "communication"
  },

  // Datos
  saveToDb: {
    label: "Guardar en DB",
    params: { table: "", data: "{}" },
    icon: Save,
    color: "#8b5cf6", // violet
    bgColor: "rgba(139, 92, 246, 0.1)",
    category: "data"
  },
  uploadFile: {
    label: "Subir Archivo",
    params: { path: "", destination: "" },
    icon: Upload,
    color: "#a855f7", // purple
    bgColor: "rgba(168, 85, 247, 0.1)",
    category: "data"
  },
  downloadFile: {
    label: "Descargar Archivo",
    params: { url: "", savePath: "" },
    icon: Download,
    color: "#06b6d4", // cyan
    bgColor: "rgba(6, 182, 212, 0.1)",
    category: "data"
  },
  errorHandler: {
    label: "Error Handler",
    params: { action: "retry", retries: 3 },
    icon: AlertCircle,
    color: "#ef4444", // red
    bgColor: "rgba(239, 68, 68, 0.1)",
    category: "data"
  },
};

// Componente de nodo personalizado
function CustomNode({ data }) {
  const template = NODE_TEMPLATES[data.kind];
  const Icon = template?.icon;
  const nodeColor = template?.color || "#94a3b8";
  const nodeBgColor = template?.bgColor || "rgba(148, 163, 184, 0.1)";

  // Colores según el estado
  const getStatusColors = () => {
    if (!data.enabled) {
      return {
        borderColor: "#475569",
        shadowColor: "rgba(71, 85, 105, 0.2)",
        iconBg: "rgba(71, 85, 105, 0.2)",
      };
    }

    switch (data.status) {
      case "running":
        return {
          borderColor: "#22c55e",
          shadowColor: "rgba(34, 197, 94, 0.5)",
          iconBg: "rgba(34, 197, 94, 0.2)",
        };
      case "success":
        return {
          borderColor: "#3b82f6",
          shadowColor: "rgba(59, 130, 246, 0.4)",
          iconBg: "rgba(59, 130, 246, 0.2)",
        };
      case "error":
        return {
          borderColor: "#ef4444",
          shadowColor: "rgba(239, 68, 68, 0.4)",
          iconBg: "rgba(239, 68, 68, 0.2)",
        };
      default:
        return {
          borderColor: nodeColor,
          shadowColor: "rgba(0, 0, 0, 0.1)",
          iconBg: nodeBgColor,
        };
    }
  };

  const statusColors = getStatusColors();

  const handleStyle = {
    width: "10px",
    height: "10px",
    background: nodeColor,
    border: `2px solid ${statusColors.borderColor}`,
    borderRadius: "50%",
    transition: "all 0.2s ease",
    boxShadow: `0 0 0 2px #0f172a`,
  };

  return (
    <>
      {/* Handles para las conexiones - 4 lados */}
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        style={handleStyle}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        style={handleStyle}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={handleStyle}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        style={handleStyle}
      />

      <div
        className="custom-node"
        style={{
          padding: "14px 18px",
          borderRadius: "12px",
          border: `2px solid ${statusColors.borderColor}`,
          background: data.enabled
            ? `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`
            : `linear-gradient(135deg, #334155 0%, #1e293b 100%)`,
          boxShadow: data.status === "running"
            ? `0 0 20px ${statusColors.shadowColor}, 0 4px 12px rgba(0,0,0,0.4)`
            : `0 4px 12px rgba(0,0,0,0.3)`,
          minWidth: "220px",
          opacity: data.enabled ? 1 : 0.7,
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
      >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* Icono del nodo */}
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "8px",
            background: statusColors.iconBg,
            border: `1.5px solid ${nodeColor}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {Icon && <Icon size={20} color={nodeColor} />}
        </div>

        {/* Contenido del nodo */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: "600",
              color: data.enabled ? "#f1f5f9" : "#94a3b8",
              marginBottom: "2px",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {data.label}
          </div>
          <div
            style={{
              fontSize: "10px",
              color: data.enabled ? "#94a3b8" : "#64748b",
              opacity: 0.7,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {template?.category || "node"}
          </div>
        </div>

        {/* Indicador de estado */}
        {data.status && data.status !== "idle" && (
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: statusColors.borderColor,
              flexShrink: 0,
              animation: data.status === "running" ? "pulse 1.5s ease-in-out infinite" : "none",
              boxShadow: `0 0 8px ${statusColors.borderColor}`,
            }}
          />
        )}
      </div>
    </div>
    </>
  );
}

const nodeTypes = {
  default: CustomNode,
  input: CustomNode,
  output: CustomNode,
};

const FLOWS = {
  sapToSalesforce: {
    name: "SAP → Salesforce",
    enabled: true,
    nodes: [
      {
        id: "trigger-1",
        type: "input",
        position: { x: 50, y: 200 },
        data: {
          label: NODE_TEMPLATES.trigger.label,
          kind: "trigger",
          params: NODE_TEMPLATES.trigger.params,
          status: "idle",
          enabled: true,
        },
      },
      {
        id: "http-1",
        position: { x: 300, y: 200 },
        data: {
          label: NODE_TEMPLATES.http.label,
          kind: "http",
          params: { url: "https://sap/api", method: "GET", headers: "{}" },
          status: "idle",
          enabled: true,
        },
      },
      {
        id: "http-2",
        position: { x: 600, y: 200 },
        data: {
          label: NODE_TEMPLATES.http.label,
          kind: "http",
          params: { url: "https://salesforce/api", method: "POST", headers: "{}" },
          status: "idle",
          enabled: true,
        },
      },
    ],
    edges: [
      {
        id: "e1",
        source: "trigger-1",
        target: "http-1",
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#94a3b8',
        },
        style: {
          strokeWidth: 2,
          stroke: '#94a3b8',
        },
      },
      {
        id: "e2",
        source: "http-1",
        target: "http-2",
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#94a3b8',
        },
        style: {
          strokeWidth: 2,
          stroke: '#94a3b8',
        },
      },
    ],
  },
  salesforceToSap: {
    name: "Salesforce → SAP",
    enabled: true,
    nodes: [
      {
        id: "trigger-1",
        type: "input",
        position: { x: 50, y: 300 },
        data: {
          label: NODE_TEMPLATES.trigger.label,
          kind: "trigger",
          params: NODE_TEMPLATES.trigger.params,
          status: "idle",
          enabled: true,
        },
      },
      {
        id: "http-1",
        position: { x: 300, y: 300 },
        data: {
          label: NODE_TEMPLATES.http.label,
          kind: "http",
          params: { url: "https://salesforce/api", method: "GET", headers: "{}" },
          status: "idle",
          enabled: true,
        },
      },
      {
        id: "http-2",
        position: { x: 600, y: 300 },
        data: {
          label: NODE_TEMPLATES.http.label,
          kind: "http",
          params: { url: "https://sap/api", method: "POST", headers: "{}" },
          status: "idle",
          enabled: true,
        },
      },
    ],
    edges: [
      {
        id: "e1",
        source: "trigger-1",
        target: "http-1",
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#94a3b8',
        },
        style: {
          strokeWidth: 2,
          stroke: '#94a3b8',
        },
      },
      {
        id: "e2",
        source: "http-1",
        target: "http-2",
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#94a3b8',
        },
        style: {
          strokeWidth: 2,
          stroke: '#94a3b8',
        },
      },
    ],
  },
};


const KIND_FIELDS = {
  // Nodos Básicos
  trigger: [],
  webhook: [
    { key: "path", label: "Path", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET", "POST", "PUT", "DELETE"] },
  ],
  http: [
    { key: "url", label: "URL", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET", "POST", "PUT", "DELETE", "PATCH"] },
    { key: "headers", label: "Headers (JSON)", type: "textarea" },
  ],
  set: [
    { key: "key", label: "Variable Name", type: "text" },
    { key: "value", label: "Value", type: "text" },
  ],
  if: [
    { key: "left", label: "Value 1", type: "text" },
    { key: "op", label: "Operator", type: "select", options: ["equal", "not_equal", "greater", "less", "contains"] },
    { key: "right", label: "Value 2", type: "text" },
  ],
  wait: [
    { key: "ms", label: "Milliseconds", type: "number" },
  ],
  transform: [
    { key: "script", label: "JavaScript Code", type: "textarea" },
  ],
  filter: [
    { key: "array", label: "Array Variable", type: "text" },
    { key: "condition", label: "Filter Condition", type: "text" },
  ],
  loop: [
    { key: "array", label: "Array Variable", type: "text" },
    { key: "itemName", label: "Item Name", type: "text" },
  ],
  json: [
    { key: "data", label: "JSON String", type: "textarea" },
  ],
  calculate: [
    { key: "expression", label: "Math Expression", type: "text" },
  ],

  // SAP
  sapProducts: [
    { key: "endpoint", label: "Endpoint", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET", "POST"] },
    { key: "filters", label: "Filters (JSON)", type: "textarea" },
  ],
  sapCustomers: [
    { key: "endpoint", label: "Endpoint", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET", "POST"] },
    { key: "filters", label: "Filters (JSON)", type: "textarea" },
  ],
  sapOrders: [
    { key: "endpoint", label: "Endpoint", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET", "POST"] },
    { key: "filters", label: "Filters (JSON)", type: "textarea" },
  ],
  sapInventory: [
    { key: "endpoint", label: "Endpoint", type: "text" },
    { key: "method", label: "Method", type: "select", options: ["GET"] },
  ],

  // Salesforce
  salesforceUpsert: [
    { key: "object", label: "Object Name", type: "text" },
    { key: "mode", label: "Mode", type: "select", options: ["insert", "update", "upsert"] },
    { key: "data", label: "Data (JSON)", type: "textarea" },
  ],
  salesforceQuery: [
    { key: "soql", label: "SOQL Query", type: "textarea" },
  ],
  salesforceDelete: [
    { key: "object", label: "Object Name", type: "text" },
    { key: "recordId", label: "Record ID", type: "text" },
  ],

  // Comunicaciones
  sendEmail: [
    { key: "to", label: "To", type: "text" },
    { key: "subject", label: "Subject", type: "text" },
    { key: "body", label: "Body", type: "textarea" },
    { key: "cc", label: "CC (opcional)", type: "text" },
    { key: "attachments", label: "Attachments (opcional)", type: "text" },
  ],
  sendWhatsApp: [
    { key: "to", label: "Phone Number", type: "text" },
    { key: "message", label: "Message", type: "textarea" },
    { key: "media", label: "Media URL (opcional)", type: "text" },
  ],
  sendSMS: [
    { key: "to", label: "Phone Number", type: "text" },
    { key: "message", label: "Message", type: "textarea" },
  ],

  // Datos
  saveToDb: [
    { key: "table", label: "Table Name", type: "text" },
    { key: "data", label: "Data (JSON)", type: "textarea" },
  ],
  uploadFile: [
    { key: "path", label: "File Path", type: "text" },
    { key: "destination", label: "Destination", type: "text" },
  ],
  downloadFile: [
    { key: "url", label: "URL", type: "text" },
    { key: "savePath", label: "Save Path", type: "text" },
  ],
  errorHandler: [
    { key: "action", label: "Action", type: "select", options: ["retry", "skip", "abort"] },
    { key: "retries", label: "Max Retries", type: "number" },
  ],
};

export default function WorkflowStudioLive() {
  const [activeFlowKey, setActiveFlowKey] = useState("sapToSalesforce");
  const [isFlowEnabled, setIsFlowEnabled] = useState(FLOWS.sapToSalesforce.enabled);
  const [nodes, setNodes, onNodesChange] = useNodesState(FLOWS.sapToSalesforce.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(FLOWS.sapToSalesforce.edges);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState(null);
  const [showLogs, setShowLogs] = useState(false);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  const selectedEdge = useMemo(
    () => edges.find((e) => e.id === selectedEdgeId) || null,
    [edges, selectedEdgeId]
  );

  const switchFlow = (flowKey) => {
    const flow = FLOWS[flowKey];
    setActiveFlowKey(flowKey);
    setIsFlowEnabled(flow.enabled);
    setNodes(
      flow.nodes.map((n) => ({
        ...n,
        data: { ...n.data, enabled: n.data.enabled ?? true },
      }))
    );
    setEdges(flow.edges);
    setSelectedNodeId(null);
    setLogs([]);
  };

  const toggleFlow = () => {
    setIsFlowEnabled((prev) => !prev);
    setLogs((l) => [
      ...l,
      `⚡ Flujo ${!isFlowEnabled ? "ACTIVADO" : "DESACTIVADO"}`,
    ]);
  };

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => addEdge({
        ...params,
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#94a3b8',
        },
        style: {
          strokeWidth: 2,
          stroke: '#94a3b8',
        },
      }, eds)),
    [setEdges]
  );

  // Función para seleccionar una conexión al hacer click
  const onEdgeClick = useCallback((event, edge) => {
    event.stopPropagation();
    setSelectedEdgeId(edge.id);
    setSelectedNodeId(null); // Deseleccionar nodo si hay uno seleccionado
  }, []);

  const addNodeOfKind = (kind) => {
    const tpl = NODE_TEMPLATES[kind];
    if (!tpl) return;

    const id = `${kind}-${Date.now()}`;

    const newNode = {
      id,
      position: {
        x: 200 + Math.random() * 400,
        y: 80 + Math.random() * 400,
      },
      data: {
        label: tpl.label,
        kind,
        params: tpl.params,
        status: "idle",
        enabled: true,
      },
    };

    setNodes((nds) => {
      const nextNodes = [...nds, newNode];
      const sourceId =
        selectedNode?.id || nds.find((n) => n.data.kind === "trigger")?.id;

      if (sourceId) {
        setEdges((eds) => [
          ...eds,
          {
            id: `e-${Date.now()}`,
            source: sourceId,
            target: id,
            animated: true,
          },
        ]);
      }

      return nextNodes;
    });
  };

  const deleteSelectedNode = () => {
    if (!selectedNode) return;
    setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
    setEdges((eds) =>
      eds.filter(
        (e) => e.source !== selectedNode.id && e.target !== selectedNode.id
      )
    );
    setSelectedNodeId(null);
  };

  const toggleSelectedNode = () => {
    if (!selectedNode) return;
    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode.id
          ? { ...n, data: { ...n.data, enabled: !n.data.enabled } }
          : n
      )
    );
  };

  const orderedPath = useMemo(() => {
    const graph = new Map();

    edges.forEach((e) => {
      if (!graph.has(e.source)) graph.set(e.source, []);
      graph.get(e.source).push(e.target);
    });

    const start = nodes.find((n) => n.data.kind === "trigger")?.id;
    if (!start) return [];

    const path = [];
    const visited = new Set();

    const dfs = (nodeId) => {
      if (visited.has(nodeId)) return;
      visited.add(nodeId);
      path.push(nodeId);
      (graph.get(nodeId) || []).forEach((child) => dfs(child));
    };

    dfs(start);
    return path;
  }, [edges, nodes]);

  const simulateExecution = async () => {
    if (!isFlowEnabled) {
      setLogs((l) => [...l, "⛔ Flujo desactivado. No se ejecuta."]);
      setShowLogs(true);
      return;
    }

    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setShowLogs(true);

    setNodes((nds) =>
      nds.map((n) => ({ ...n, data: { ...n.data, status: "idle" } }))
    );

    for (const nodeId of orderedPath) {
      const node = nodes.find((n) => n.id === nodeId);
      if (!node) continue;

      if (!node.data.enabled) {
        setLogs((l) => [
          ...l,
          `⏭️ ${node.data.label} omitido (desactivado)`,
        ]);
        continue;
      }

      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? { ...n, data: { ...n.data, status: "running" } }
            : n
        )
      );
      setLogs((l) => [...l, `▶ Ejecutando ${node.data.label}...`]);
      await sleep(700 + Math.random() * 600);

      const ok = Math.random() > 0.1;
      setNodes((nds) =>
        nds.map((n) =>
          n.id === nodeId
            ? {
                ...n,
                data: { ...n.data, status: ok ? "success" : "error" },
              }
            : n
        )
      );
      setLogs((l) => [
        ...l,
        ok
          ? `✅ ${node.data.label} OK`
          : `❌ ${node.data.label} ERROR`,
      ]);

      if (!ok) break;
    }

    setIsRunning(false);
  };


  const updateSelectedNode = (field, value) => {
    if (!selectedNode) return;
    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode.id
          ? {
              ...n,
              data: {
                ...n.data,
                ...(field === "label"
                  ? { label: value }
                  : {
                      params: {
                        ...n.data.params,
                        [field]: value,
                      },
                    }),
              },
            }
          : n
      )
    );
  };

  // Función para invertir la dirección de una conexión
  const reverseSelectedEdge = () => {
    if (!selectedEdge) return;
    setEdges((eds) =>
      eds.map((e) =>
        e.id === selectedEdge.id
          ? {
              ...e,
              source: e.target,
              target: e.source,
              sourceHandle: e.targetHandle,
              targetHandle: e.sourceHandle,
              // Mantener el marcador de flecha para que la dirección sea visible
              markerEnd: e.markerEnd || {
                type: MarkerType.ArrowClosed,
                width: 20,
                height: 20,
                color: '#94a3b8',
              },
              style: e.style || {
                strokeWidth: 2,
                stroke: '#94a3b8',
              },
            }
          : e
      )
    );
    setLogs((l) => [
      ...l,
      `🔄 Dirección invertida: ${selectedEdge.target} → ${selectedEdge.source}`,
    ]);
  };

  // Función para eliminar la conexión seleccionada
  const deleteSelectedEdge = () => {
    if (!selectedEdge) return;
    setEdges((eds) => eds.filter((e) => e.id !== selectedEdge.id));
    setLogs((l) => [
      ...l,
      `🗑️ Conexión eliminada: ${selectedEdge.source} → ${selectedEdge.target}`,
    ]);
    setSelectedEdgeId(null);
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-neutral-100">
      {/* Header mejorado */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
            <span className="text-xl">⚡</span>
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Workflow Studio
            </h1>
            <p className="text-xs text-slate-400">{FLOWS[activeFlowKey].name}</p>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <button
            onClick={toggleFlow}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2 ${
              isFlowEnabled
                ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white hover:from-emerald-500 hover:to-green-500"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {isFlowEnabled ? <Power size={16} /> : <PowerOff size={16} />}
            <span>{isFlowEnabled ? "Activo" : "Inactivo"}</span>
          </button>
          <button
            onClick={simulateExecution}
            disabled={isRunning}
            className={`px-5 py-2 text-sm rounded-lg font-medium transition-all duration-300 shadow-md flex items-center gap-2 ${
              isRunning
                ? "bg-gradient-to-r from-blue-600 to-blue-700 animate-pulse"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 hover:shadow-xl transform hover:scale-105"
            } text-white disabled:cursor-not-allowed`}
          >
            {isRunning ? (
              <>
                <Pause size={16} />
                <span>Ejecutando...</span>
              </>
            ) : (
              <>
                <Play size={16} />
                <span>Ejecutar Workflow</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs de flujos mejorados */}
      <div className="flex gap-2 px-6 py-3 border-b border-slate-700/50 text-sm bg-slate-900/60">
        {Object.keys(FLOWS).map((k) => (
          <button
            key={k}
            onClick={() => switchFlow(k)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeFlowKey === k
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {FLOWS[k].name}
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Panel lateral izquierdo mejorado */}
        <div className="w-72 bg-slate-900/80 backdrop-blur-sm border-r border-slate-700/50 p-4 space-y-4 overflow-y-auto">
          {/* Sección Nodos Básicos */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-blue-500 rounded"></span>
              Nodos Básicos
            </h3>
            <div className="space-y-2">
              {["trigger", "webhook", "http", "set", "if", "wait", "transform", "filter", "loop", "json", "calculate"].map((k) => {
                const Icon = NODE_TEMPLATES[k]?.icon;
                return (
                  <button
                    key={k}
                    onClick={() => addNodeOfKind(k)}
                    className="w-full bg-slate-800 hover:bg-slate-700 px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-200 hover:shadow-md hover:translate-x-1 border border-slate-700 hover:border-slate-600 group"
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon size={16} className="text-blue-400 group-hover:text-blue-300" />}
                      <span>{NODE_TEMPLATES[k]?.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sección SAP */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-indigo-500 rounded"></span>
              SAP Integration
            </h3>
            <div className="space-y-2">
              {["sapProducts", "sapCustomers", "sapOrders", "sapInventory"].map((k) => {
                const Icon = NODE_TEMPLATES[k]?.icon;
                return (
                  <button
                    key={k}
                    onClick={() => addNodeOfKind(k)}
                    className="w-full bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-600 hover:to-indigo-500 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:shadow-lg text-white font-medium"
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon size={16} />}
                      <span>{NODE_TEMPLATES[k]?.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sección Salesforce */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-sky-500 rounded"></span>
              Salesforce
            </h3>
            <div className="space-y-2">
              {["salesforceUpsert", "salesforceQuery", "salesforceDelete"].map((k) => {
                const Icon = NODE_TEMPLATES[k]?.icon;
                return (
                  <button
                    key={k}
                    onClick={() => addNodeOfKind(k)}
                    className="w-full bg-gradient-to-r from-sky-700 to-sky-600 hover:from-sky-600 hover:to-sky-500 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:shadow-lg text-white font-medium"
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon size={16} />}
                      <span>{NODE_TEMPLATES[k]?.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sección Comunicaciones */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-emerald-500 rounded"></span>
              Comunicaciones
            </h3>
            <div className="space-y-2">
              {["sendEmail", "sendWhatsApp", "sendSMS"].map((k) => {
                const Icon = NODE_TEMPLATES[k]?.icon;
                return (
                  <button
                    key={k}
                    onClick={() => addNodeOfKind(k)}
                    className="w-full bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:shadow-lg text-white font-medium"
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon size={16} />}
                      <span>{NODE_TEMPLATES[k]?.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sección Datos */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-purple-500 rounded"></span>
              Datos & Archivos
            </h3>
            <div className="space-y-2">
              {["saveToDb", "uploadFile", "downloadFile", "errorHandler"].map((k) => {
                const Icon = NODE_TEMPLATES[k]?.icon;
                return (
                  <button
                    key={k}
                    onClick={() => addNodeOfKind(k)}
                    className="w-full bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:shadow-lg text-white font-medium"
                  >
                    <span className="flex items-center gap-2">
                      {Icon && <Icon size={16} />}
                      <span>{NODE_TEMPLATES[k]?.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges.map((edge) => ({
              ...edge,
              selected: edge.id === selectedEdgeId,
            }))}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onEdgeClick={onEdgeClick}
            onNodeClick={(_, node) => {
              setSelectedNodeId(node.id);
              setSelectedEdgeId(null); // Deseleccionar edge si hay uno seleccionado
            }}
            onPaneClick={() => {
              setSelectedNodeId(null);
              setSelectedEdgeId(null);
            }}
            nodeTypes={nodeTypes}
            fitView
          >
            <Background gap={18} size={1} />
            <MiniMap />
            <Controls />
          </ReactFlow>
        </div>

        {/* Panel de configuración mejorado - Solo visible cuando hay nodo seleccionado */}
        {selectedNode && (
          <div className="w-96 border-l border-slate-700/50 bg-slate-900/80 backdrop-blur-sm p-5 text-sm overflow-y-auto animate-slideInRight">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold mb-1 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Configuración
                </h3>
                <p className="text-xs text-slate-400">Edita las propiedades del nodo</p>
              </div>

              {/* Nombre del nodo */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Nombre del Nodo
                </label>
                <input
                  className="w-full bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-100"
                  value={selectedNode.data.label}
                  onChange={(e) => updateSelectedNode("label", e.target.value)}
                  placeholder="Nombre del nodo"
                />
              </div>

              {/* Acciones del nodo */}
              <div className="space-y-2">
                <button
                  onClick={toggleSelectedNode}
                  className={`w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2 ${
                    selectedNode.data.enabled
                      ? "bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white"
                      : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white"
                  }`}
                >
                  {selectedNode.data.enabled ? (
                    <>
                      <PowerOff size={16} />
                      <span>Desactivar Nodo</span>
                    </>
                  ) : (
                    <>
                      <Power size={16} />
                      <span>Activar Nodo</span>
                    </>
                  )}
                </button>
                <button
                  onClick={deleteSelectedNode}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-3 py-2.5 rounded-lg text-white text-sm font-medium transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  <span>Eliminar Nodo</span>
                </button>
              </div>

              {/* Estado del nodo */}
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Estado</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
                      selectedNode.data.enabled
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {selectedNode.data.enabled ? (
                      <>
                        <Power size={12} />
                        <span>Activo</span>
                      </>
                    ) : (
                      <>
                        <PowerOff size={12} />
                        <span>Inactivo</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Parámetros */}
              {KIND_FIELDS[selectedNode.data.kind]?.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-purple-500 rounded"></span>
                    Parámetros
                  </h4>
                  <div className="space-y-3">
                    {KIND_FIELDS[selectedNode.data.kind]?.map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                          {f.label}
                        </label>
                        {f.type === "textarea" ? (
                          <textarea
                            className="w-full bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-slate-100 text-sm font-mono resize-none"
                            value={selectedNode.data.params?.[f.key] ?? ""}
                            onChange={(e) => updateSelectedNode(f.key, e.target.value)}
                            placeholder={`Ingresa ${f.label.toLowerCase()}`}
                            rows={3}
                          />
                        ) : f.type === "select" ? (
                          <select
                            className="w-full bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-slate-100 text-sm"
                            value={selectedNode.data.params?.[f.key] ?? ""}
                            onChange={(e) => updateSelectedNode(f.key, e.target.value)}
                          >
                            <option value="">Seleccionar...</option>
                            {f.options?.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : f.type === "number" ? (
                          <input
                            type="number"
                            className="w-full bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-slate-100 text-sm"
                            value={selectedNode.data.params?.[f.key] ?? ""}
                            onChange={(e) => updateSelectedNode(f.key, e.target.value)}
                            placeholder={`Ingresa ${f.label.toLowerCase()}`}
                          />
                        ) : (
                          <input
                            type="text"
                            className="w-full bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-slate-100 text-sm"
                            value={selectedNode.data.params?.[f.key] ?? ""}
                            onChange={(e) => updateSelectedNode(f.key, e.target.value)}
                            placeholder={`Ingresa ${f.label.toLowerCase()}`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Información del nodo */}
              <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
                <div className="text-xs text-slate-400">
                  <span className="font-semibold">Tipo:</span>{" "}
                  <span className="text-slate-300 font-mono">{selectedNode.data.kind}</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  <span className="font-semibold">ID:</span>{" "}
                  <span className="text-slate-300 font-mono text-[10px]">{selectedNode.id}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Panel de configuración de conexión - Solo visible cuando hay conexión seleccionada */}
        {selectedEdge && (
          <div className="w-96 border-l border-slate-700/50 bg-slate-900/80 backdrop-blur-sm p-5 text-sm overflow-y-auto animate-slideInRight">
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold mb-1 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Configuración de Conexión
                </h3>
                <p className="text-xs text-slate-400">Edita las propiedades de la conexión</p>
              </div>

              {/* Dirección de la conexión */}
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                <label className="block text-xs font-semibold text-slate-300 mb-3">
                  Dirección del Flujo
                </label>
                <div className="flex items-center justify-between gap-2 p-3 bg-slate-900/50 rounded-lg border border-slate-700 relative overflow-hidden">
                  {/* Efecto de flujo animado */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="w-full h-full relative">
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/30 to-transparent animate-pulse"></div>
                    </div>
                  </div>

                  <div className="flex-1 text-center relative z-10">
                    <div className="text-xs text-slate-400 mb-1 font-semibold">Origen</div>
                    <div className="text-sm font-mono text-blue-400 font-bold truncate px-2 py-1 bg-blue-500/10 rounded border border-blue-500/30" title={selectedEdge.source}>
                      {selectedEdge.source}
                    </div>
                  </div>

                  <div className="flex-shrink-0 relative z-10">
                    <div className="relative">
                      <svg className="w-8 h-8 text-green-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <div className="absolute -inset-1 bg-green-400/20 rounded-full blur-sm"></div>
                    </div>
                  </div>

                  <div className="flex-1 text-center relative z-10">
                    <div className="text-xs text-slate-400 mb-1 font-semibold">Destino</div>
                    <div className="text-sm font-mono text-purple-400 font-bold truncate px-2 py-1 bg-purple-500/10 rounded border border-purple-500/30" title={selectedEdge.target}>
                      {selectedEdge.target}
                    </div>
                  </div>
                </div>

                {/* Etiqueta visual grande de dirección */}
                <div className="mt-3 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
                    <span className="text-xs font-mono text-blue-300">{selectedEdge.source}</span>
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-mono text-purple-300">{selectedEdge.target}</span>
                  </div>
                </div>
              </div>

              {/* Acciones de la conexión */}
              <div className="space-y-2">
                <button
                  onClick={reverseSelectedEdge}
                  className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 px-3 py-2.5 rounded-lg text-white text-sm font-medium transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  <span>Invertir Dirección</span>
                </button>
                <button
                  onClick={deleteSelectedEdge}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-3 py-2.5 rounded-lg text-white text-sm font-medium transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  <span>Eliminar Conexión</span>
                </button>
              </div>

              {/* Información de la conexión */}
              <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
                <div className="text-xs text-slate-400">
                  <span className="font-semibold">ID:</span>{" "}
                  <span className="text-slate-300 font-mono text-[10px]">{selectedEdge.id}</span>
                </div>
                {selectedEdge.sourceHandle && (
                  <div className="text-xs text-slate-400 mt-1">
                    <span className="font-semibold">Handle Origen:</span>{" "}
                    <span className="text-slate-300 font-mono text-[10px]">{selectedEdge.sourceHandle}</span>
                  </div>
                )}
                {selectedEdge.targetHandle && (
                  <div className="text-xs text-slate-400 mt-1">
                    <span className="font-semibold">Handle Destino:</span>{" "}
                    <span className="text-slate-300 font-mono text-[10px]">{selectedEdge.targetHandle}</span>
                  </div>
                )}
                <div className="text-xs text-slate-400 mt-1">
                  <span className="font-semibold">Animado:</span>{" "}
                  <span className="text-slate-300">{selectedEdge.animated ? "Sí" : "No"}</span>
                </div>
              </div>

              {/* Ayuda visual */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-xs text-blue-300">
                    <p className="font-semibold mb-1">Tip:</p>
                    <p className="text-blue-200/80">Haz click en "Invertir Dirección" para cambiar el sentido del flujo de datos entre los nodos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Panel de logs mejorado - Solo visible cuando showLogs es true */}
        {showLogs && (
          <div className="w-80 border-l border-slate-700/50 bg-slate-950/90 backdrop-blur-sm p-4 flex flex-col animate-slideInRight">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Logs de Ejecución
                </h3>
                <p className="text-xs text-slate-500 mt-1">Historial de eventos del workflow</p>
              </div>
              <button
                onClick={() => setShowLogs(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                title="Cerrar logs"
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-auto space-y-2 font-mono text-xs">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center mb-3">
                    <span className="text-2xl">📝</span>
                  </div>
                  <p className="text-slate-500 text-xs">Sin ejecuciones</p>
                  <p className="text-slate-600 text-[10px] mt-1">Ejecuta un workflow para ver logs</p>
                </div>
              ) : (
                logs.map((l, i) => {
                  const isError = l.includes("❌") || l.includes("ERROR");
                  const isSuccess = l.includes("✅") || l.includes("OK");
                  const isRunning = l.includes("▶") || l.includes("Ejecutando");
                  const isSkipped = l.includes("⏭️") || l.includes("omitido");
                  const isSystem = l.includes("⚡") || l.includes("⛔");

                  return (
                    <div
                      key={i}
                      className={`p-2.5 rounded-lg border transition-all duration-200 ${
                        isError
                          ? "bg-red-500/10 border-red-500/30 text-red-400"
                          : isSuccess
                          ? "bg-green-500/10 border-green-500/30 text-green-400"
                          : isRunning
                          ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                          : isSkipped
                          ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
                          : isSystem
                          ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
                          : "bg-slate-800/50 border-slate-700/30 text-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-[10px] text-slate-500 mt-0.5 font-sans">
                          {new Date().toLocaleTimeString()}
                        </span>
                        <span className="flex-1">{l}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {logs.length > 0 && (
              <button
                onClick={() => setLogs([])}
                className="mt-3 w-full px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-all duration-200 border border-slate-700"
              >
                🗑️ Limpiar Logs
              </button>
            )}
          </div>
        )}

        {/* Botón flotante para mostrar logs cuando está oculto */}
        {!showLogs && logs.length > 0 && (
          <button
            onClick={() => setShowLogs(true)}
            className="fixed bottom-6 right-6 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 z-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-sm font-medium">Ver Logs ({logs.length})</span>
          </button>
        )}
      </div>
    </div>
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
