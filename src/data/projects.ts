import type { ProjectItem } from "../types/portfolio";

export const projects: ProjectItem[] = [
 {
    id: "opspilot-ai",
    title: "OpsPilot AI – Operations Management Platform",
    subtitle: "Personal Full Stack Project | MERN Stack with TypeScript",
    period: "Core Completed · Enhancements In Progress",
    category: "MERN Stack",
    summary:
      "Full-stack MERN + TypeScript platform to manage customers, assets, technicians, and work orders through a centralized dashboard. Features RBAC, status transition rules, and activity tracking.",
    details: [
      "Centralizes customer, asset, technician, and work-order lifecycle management with role-specific dashboards and Recharts analytics.",
      "Secures routes and REST APIs with JWT authentication, bcryptjs password hashing, Zod validation, Helmet, CORS, and RBAC (Admin, Manager, Technician).",
      "Models relational data in MongoDB/Mongoose across User, Customer, Asset, WorkOrder, WorkOrderActivity, and Counter (atomic sequence for unique technician IDs).",
    ],
    responsibilities: [
      "Architected and built both the React 19 / TypeScript frontend (MUI, Redux Toolkit, Framer Motion, Axios) and Express 5 / TypeScript backend.",
      "Enforced real-world business rules including asset-ownership validation during work-order creation and strict work-order status transitions.",
      "Deployed frontend on Netlify, backend on Render, and configured MongoDB Atlas; planned future AI-assisted insights and predictive maintenance.",
    ],
    modules: [
      {
        name: "Admin",
        items: [
          "Dashboard",
          "Work Orders",
          "Assets",
          "Customers",
          "Technician Management",
        ],
      },
      {
        name: "Manager",
        items: [
          "Dashboard",
          "Work Orders",
          "Assets",
          "Customers",
          "Technicians",
        ],
      },
      {
        name: "Technician",
        items: [
          "Dashboard",
          "My Work Orders",
          "Assets",
        ],
      },
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Zod",
      "Helmet",
      "Recharts",
      "Framer Motion",
    ],
    metrics: "6 Mongoose Models · 3 RBAC Roles · Core Complete",
    aiTools: "Built with ChatGPT",
    liveUrl: "https://opsnexa.netlify.app/",
    githubUrl: "https://github.com/Preethipa/OpsPilot-AI",
  },
  {
    id: "erp-item-sales",
    title: "ERP – Item Master & Sales",
    subtitle: "Sales Logistics & Sales Promotions",
    period: "May 2026 – August 2026",
    category: "Enterprise ERP/WMS",
    summary:
 "Enterprise ERP suite covering Item Master (10,000+ items across 20+ customers), Sales (15+ customers), Promotions, and Sales Logistics. Linked seamlessly with Purchase, DMS, MIS, and Fresh Purchase.",
   details: [
      "Manages a centralized Item Master containing 10,000+ items—including vendors, customers, branches, stock, CBM, barcodes, and pricing—linked across ERP, Purchase, Sales, DMS, MIS, and Fresh Purchase (used by 20+ customers).",
      "Runs core Sales Order, Invoice, Return, and a five-stage Sales Logistics workflow (Pick → Pack → Load → Delivery → Stamp) used by 15+ customers.",
      "Supports Discount Coupons, Buy X Get Y, Gift Vouchers, and price/quantity-based promotions.",
    ],
    responsibilities: [
      "Built full-stack features for Sales Promotion and Sales Logistics using Claude Code (GenAI) with code review, UI refinement, and SQL/API testing.",
      "Created Node.js REST API operations for Summary, Get Row, Update, and Delete.",
      "Handled performance optimization, Redux state cleanup, reusable MUI components, and production support.",
    ],
  modules: [
  {
    name: "Core Sales",
    items: [
      "Sales Order",
      "Sales Invoice",
      "Sales Return",
    ],
  },
  {
    name: "Pending Orders",
    items: [
      "Sales Quotation",
      "Sales Order",
      "Service Sales Quotation",
      "Service Sales Order",
    ],
  },
  {
    name: "Sales Promotion",
    items: [
      "Discount Coupon",
      "Special Promotion Wizard",
      "Special Promotion Total",
      "Special Promotion ",
      "Gift Voucher",
      "Gift Voucher Report",
      "Buy & Instant Discount",
      "Buy & Get Gift Voucher",
      "Buy & Get GV Items",
      "Buy X & Get Y Amount",
    ],
  },
  {
    name: "Sales Logistics",
    items: [
      "Pick List",
      "Pack List",
      "Load List",
      "Delivery List",
      "Stamp List",
    ],
  },
],
    tech: ["React.js", "JavaScript", "Redux", "MUI", "REST APIs", "Node.js", "SQL"],
metrics: "10,000+ Items · 20+ Item Master Customers · 15+ Sales Customers",    aiTools: "Built with Claude Code (GenAI)",
  },
  {
    id: "fresh-purchase",
    title: "Fresh Purchase Management",
    subtitle: "Dusys IT Solutions",
    period: "January 2026 – April 2026",
    category: "Enterprise ERP/WMS",
    summary:
"End-to-end fresh goods procurement system managing requests, orders, van receiving, and stock updates. Applies margin update and variance business logics to help cut stock mismatches by 70%.",
   details: [
      "Covers the five-stage workflow: Order → Purchase → Van Receiving → Confirm → Stock Update.",
      "Implements core business logic including received-quantity, pending-quantity, margin updates, and variance calculations across ERP transaction screens.",
      "Connects frontend forms to REST APIs and SQL Server for accurate real-time inventory updates.",
    ],
    responsibilities: [
      "Developed foundational Trainee-level modules (DC Request, DC Margin Update) and expanded into full-stack Request, Orders, Purchase, and Return modules.",
      "Used Claude Code (GenAI) for assisted full-stack development, reviewing code, refining UI, and validating backend/SQL logic.",
      "Tested development pages across multiple systems and devices using ngrok.",
    ],
modules: [
  {
    name: "Purchase",
    items: ["Fresh Purchase Posting", "Fresh DC Margin"],
  },
  {
    name: "Order",
    items: ["Request", "Consolidation"],
  },
  {
    name: "Buyer",
    items: ["Order", "Purchase", "Confirm", "Order Close", "Margin Update"],
  },
  {
    name: "Van",
    items: ["Receiving"],
  },
  {
    name: "Transaction Branch",
    items: ["Generate Purchase", "Truck Unload", "Stock Transfer"],
  }
],
    tech: ["React.js", "JavaScript", "MUI", "REST APIs", "Node.js", "SQL", "ngrok"],
    metrics: "70% Fewer Stock Mismatches",
    aiTools: "Built with Claude Code (GenAI)",
  },
  {
    id: "promotion-automation",
    title: "Promotion Automation Platform (PAP)",
    subtitle: "Dusys IT Solutions",
    period: "December 2025 – January 2026",
    category: "Enterprise ERP/WMS",
    summary:
      "Configurable promotion management platform for item selection, rule validation, and discount pricing. Built to handle 100+ active promotions across 1,000+ items.",
    details: [
      "Streamlines promotion configuration, item verification, validation, and pricing workflows.",
      "Supports large-scale campaigns involving 100+ active promotions and 1,000+ SKUs.",
      "Uses SQL Server checks to validate pricing and discount accuracy before activation.",
    ],
    responsibilities: [
      "Developed promotion configuration, verification, and pricing UI screens with React.js and MUI.",
      "Used ChatGPT for AI-assisted debugging, code analysis, and implementation support.",
      "Ran SQL queries to test and validate promotion and pricing records.",
      "Deployed PAP project modules to Microsoft Azure."
    ],
modules: [
  {
    name: "Promotion Lifecycle",
    items: [
      "Promotion Initialization",
      "Category Selection",
      "Item Selection",
      "Item Verification",
      "Designing",
      "Proof Reading",
      "Send To Printing",
      "Received From Printing",
      "Distribution",
      "Analyzing",
      "Credit Note",
    ],
  },
],
    tech: ["React.js", "JavaScript", "MUI", "REST APIs", "SQL"],
    metrics: "100+ Promotions · 1,000+ Items",
    aiTools: "Built with ChatGPT",
  },
  {
    id: "wms",
    title: "Warehouse Management System (WMS)",
    subtitle: "Dusys IT Solutions",
    period: "May 2025 – November 2025",
    category: "Enterprise ERP/WMS",
    summary:
      "Multi-warehouse operations system handling receiving, putaway, picking, packing, loading, and stock transfers. Supports 100+ warehouses and 50+ daily transactions.",
    details: [
      "Digitizes five core warehouse stages: Receiving, Putaway, Picking, Packing, and Loading.",
      "Manages four inventory transaction types: Receipts, Issues, Transfers, and Adjustments.",
      "Runs across 100+ warehouses with API-backed validation and Azure-hosted production environments.",
    ],
    responsibilities: [
      "Built Cyclic Count Setting UI (Trainee), Item Request & Approval (Junior), and supported core operations/performance tuning (Senior).",
      "Used Claude Code (GenAI) on Loading and Picking workflows, handling code review, UI enhancements, and testing.",
      "Removed redundant code, optimized Redux/API calls, and resolved production issues across live releases.",
      "Deployed Item Request & Approve and Import Purchase modules to Microsoft Azure."
    ],
  modules: [
  {
    name: "Inbound & Receiving",
    items: ["Inbound", "GRN", "GRV", "Put-away", "Import Purchase Planning"],
  },
  {
    name: "Inventory & Storage",
    items: ["Physical Stock", "Bin Transfer", "Box & Pallet Management", "Stock Transfer"],
  },
  {
    name: "Outbound & Dispatch",
    items: ["Picking", "Loading", "Unloading"],
  },
   {
    name: "Reporting",
    items: ["GP Target Department Details Report"],
  },
],
    tech: ["React.js", "JavaScript", "Redux", "MUI", "REST APIs", "SQL", "Azure"],
    metrics: "100+ Warehouses · 50+ Daily Txns",
    aiTools: "Loading & Picking built with Claude Code (GenAI)",
  },
  {
    id: "tms",
    title: "Task Management System",
    subtitle: "Dusys IT Solutions",
    period: "March 2024 – April 2025",
    category: "Enterprise ERP/WMS",
    summary:
      "Internal workflow and tracking platform built with 10 modules and interactive Recharts dashboards. Led end-to-end from development to Microsoft Azure deployment for 25+ users.",
    details: [
      "Centralizes daily employee tasks, project tracking, client visits, AMC, and expense reporting.",
      "Provides Recharts dashboards and heatmaps to visualize task statuses and team progress.",
      "Deployed on Microsoft Azure and actively used by 25+ internal team members.",
    ],
    responsibilities: [
      "Led the project for one full year from requirement gathering and UI development through Azure deployment.",
      "Built all 10 responsive React.js modules, integrated REST APIs, and implemented analytics dashboards.",
      "Addressed user feedback, supported releases, and coordinated with stakeholders.",
      "Deployed the 10-module Task Management System to Microsoft Azure and supported 25+ active users."
    ],
  modules: [
  {
    name: "Workspace & Tracking",
    items: ["Home", "My Work", "Lead Project", "Activity", "Enhancement", "HeatMap"],
  },
  {
    name: "Operations & Reporting",
    items: ["Client Visit", "AMC", "Expenses Booking", "Daily Report"],
  },
],
    tech: ["React.js", "JavaScript", "MUI", "Recharts", "REST APIs", "Azure"],
metrics: "10 Modules · 25+ Active Users · Deployed to Azure", 
 },
 {
    id: "bakery-pre-booking",
    title: "Bakery Pre-Booking App",
    subtitle: "Dusys IT Solutions · Client: Mindset",
    period: "Production Module · Deployed to Azure",
    category: "Enterprise ERP/WMS",
    summary:
      "End-to-end pre-booking module for Mindset covering summary, new order, posting, delivery, and cancellation workflows. Loads user-specific data with custom business logic and Azure deployment.",
    details: [
      "Manages the complete pre-booking lifecycle across Summary, New Order, Post, Delivery, and Cancelled views.",
      "Loads data dynamically based on the logged-in user and enforces client-specific business logic on order transitions.",
      "Includes report analysis and ongoing enhancements aligned with real-world operational requirements.",
    ],
    responsibilities: [
      "Handled end-to-end development through production deployment on Microsoft Azure.",
      "Collaborated directly with the Reporting Manager (RM) to resolve production issues and deliver enhancements.",
      "Performed report analysis and validated user-scoped data loading and business rules.",
    ],
    modules: [
      {
        name: "Pre-Booking Workflow",
        items: [
          "Summary Page",
          "New Order",
          "Post",
          "Delivery",
          "Cancelled",
        ],
      },
      {
        name: "Data & Operations",
        items: [
          "User-Based Data Loading",
          "Business Logic Validation",
          "Report Analysis",
        ],
      },
    ],
    tech: ["React.js", "JavaScript", "MUI", "REST APIs", "SQL", "Azure"],
    metrics: "End-to-End · Deployed to Azure",
  },
];