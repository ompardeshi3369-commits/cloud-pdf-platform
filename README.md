# ☁️ Cloud-Native Serverless Document Processing Platform

An enterprise-grade, cloud-native document management and transformation platform built on **Serverless (FaaS)** and **Backend-as-a-Service (BaaS)** architectures.

---

## 📌 Executive Summary & Cloud Problem Statement

Traditional document processing systems run on monolithic servers (e.g., dedicated VMs or on-premise hardware) that incur continuous 24/7 idle costs and experience memory exhaustion during peak compute-intensive tasks (e.g., OCR, multi-file merging, high-ratio compression).

This project resolves these architectural bottlenecks by decoupling compute from storage:
1. **Compute (FaaS)**: Offloads bursty document transformations to event-driven **Edge Functions (Deno Runtime)** that scale automatically from zero to thousands of instances.
2. **Database (BaaS)**: Leverages managed cloud PostgreSQL with **Row-Level Security (RLS)** for secure multi-tenant isolation.
3. **Storage (Cloud Bucket)**: Persists documents in an **S3-compatible Cloud Storage Vault** with AES-256 encryption at rest and time-limited Signed URLs.

---

## 🏛️ System Architecture

```
               [ User Browser / Client Tier ]
                             │
            HTTPS REST / WebSocket Traffic
                             ▼
     ┌─────────────────────────────────────────────────┐
     │          Global Edge CDN Distribution           │
     └─────────────────────────────────────────────────┘
                             │
              ┌──────────────┴──────────────┐
              ▼                             ▼
   ┌──────────────────────┐      ┌──────────────────────┐
   │ Serverless FaaS Node │      │  Cloud BaaS Tier     │
   │ (Supabase Edge/Deno) │      │ (Managed Postgres)   │
   │ - pdf-process        │      │ - Auth & Sessions    │
   │ - Dynamic Scaling    │      │ - Row Level Security │
   └──────────────────────┘      └──────────────────────┘
              │                             │
              ▼                             ▼
   ┌──────────────────────┐      ┌──────────────────────┐
   │ Cloud Microservice   │      │ Cloud Storage Vault  │
   │ Processing Engine    │◄────►│ (S3-Compatible /     │
   │ (OCR, Compression)   │      │  AES-256 Encrypted)  │
   └──────────────────────┘      └──────────────────────┘
```

---

## 📊 NIST Cloud Computing Compliance

This platform strictly adheres to the National Institute of Standards and Technology (NIST) definition of cloud computing:

| NIST Essential Characteristic | Architectural Implementation | Cloud Advantage |
| :--- | :--- | :--- |
| **On-Demand Self-Service** | Users initiate PDF operations directly via web interface without human administration. | Instant provisioning |
| **Broad Network Access** | Stateless REST APIs and Edge Endpoints accessible across any device and operating system. | Cross-platform compatibility |
| **Resource Pooling** | Multi-tenant serverless execution containers dynamically allocated across shared cloud nodes. | High hardware efficiency |
| **Rapid Elasticity** | Edge workers automatically instantiate on traffic spikes and spin down when idle. | Zero server downtime |
| **Measured Service** | Resource utilization strictly tracked per millisecond execution slice and storage gigabyte. | Pay-As-You-Go ($0.00 idle cost) |

---

## 🚀 Key Features

- **Document Tools**:
  - Merge & Split PDF
  - Lossless & High-Ratio Compression
  - Conversion (PDF to Office, Images to PDF, etc.)
  - Security (AES Protection, Password Unlock, Watermarking)
- **Cloud Infrastructure Console (`/cloud`)**:
  - Live Round-Trip Cloud Latency Meter (ms)
  - Real-time Serverless Invocation Logs
  - NIST Cloud Architecture Mapping
  - S3 Object Storage Explorer with Signed Download URLs

---

## 🛠️ Technology Stack

- **Frontend / Client**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **Serverless Compute (FaaS)**: Supabase Edge Functions (Deno Runtime)
- **Backend / Database (BaaS)**: Supabase Managed PostgreSQL with Row-Level Security (RLS)
- **Storage Tier**: S3-Compatible Cloud Object Storage with AES-256 Server-Side Encryption
- **Package Manager**: npm / bun

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Execution

1. **Clone the repository:**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd pdf
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   *(On Windows PowerShell, use `npm.cmd run dev` or double-click `run.bat`)*

4. **Open in browser:**
   ```
   http://localhost:8080
   ```

---

## 👥 Project Team & Contributors

| Member Name | Role / Responsibility | GitHub Profile |
| :--- | :--- | :--- |
| **Om Pardeshi** | Cloud Architecture & Serverless FaaS Integration | [@ompardeshi3369-commits](https://github.com/ompardeshi3369-commits) |
| **Group Member 2** | Cloud Database (BaaS) & Security Policies (RLS) | [@username](https://github.com/) |
| **Group Member 3** | Frontend Client & Cloud Telemetry Console | [@username](https://github.com/) |

---

## 📄 License
MIT License. Built for Cloud Computing Academic Project Evaluation.
