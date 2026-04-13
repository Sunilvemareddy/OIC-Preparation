export const OIC_DOCUMENTATION = `
# 🟠 ORACLE INTEGRATION CLOUD (OIC) — COMPLETE PREPARATION DOCUMENT
### *A Comprehensive Trainer's Guide — 44 Classrooms | 30 Integrations | All Modules*

---

> 📘 **Official Reference:** [Oracle Integration Official Documentation](https://docs.oracle.com/en/cloud/paas/application-integration/)
> 🔗 **Oracle Integration Product Page:** [oracle.com/integration](https://www.oracle.com/integration/application-integration/)

---

# 🔷 COURSE OVERVIEW

Oracle Integration Cloud (OIC) is a powerful platform that allows organizations to seamlessly connect their applications, data, and processes across various environments, whether on-premises or in the cloud. Designed with both technical and non-technical users in mind, OIC simplifies integration tasks through its intuitive, low-code interface.

Oracle Integration Cloud (OIC) is a comprehensive integration platform as a service (iPaaS) offered by Oracle. It enables businesses to connect their applications—both on-premises and in the cloud—facilitating seamless data sharing and workflow automation.

This preparation guide covers **44 Classrooms** across **6 Modules** and **30 Hands-On Integration Builds**, structured from Foundation to Advanced Real-World Projects.

---

# 📦 MODULE 1 — FOUNDATION

## 🎓 Class 1 · OIC Architecture & Platform Overview

### 🧠 What Is OIC?

Oracle Integration (OIC) is what makes AI agents work. With a single click, customers can convert their trusted application integrations into MCP servers that give agents the enterprise data and predictable automation they need to act. Oracle Integration's agentic AI capabilities, including natural language authoring and real-time observability, help make every automated action explainable, governed, and recoverable.

Oracle Integration Cloud 3 (OIC 3) is the latest version of Oracle's cloud-based integration platform. It enables organizations to connect various applications, data, and services across on-premises and cloud environments. OIC 3 offers enhanced features, such as an improved user interface, expanded adapter library, and advanced monitoring and analytics.

### 🏗️ OIC Platform Architecture

Oracle Integration Cloud (OIC) is an integration platform that combines three cores: application integration (connectors and orchestrations), process automation (human tasks and approvals), and visual mapping (drag-and-drop transforms). It runs on Oracle Cloud Infrastructure (OCI) for scale and enterprise security, and supports both event-driven and scheduled patterns.

Think of OIC as a **three-engine aircraft**:
- ✈️ **Engine 1 — Integration Cloud Service (ICS):** Connects applications via adapters and orchestrations.
- ✈️ **Engine 2 — Process Cloud Service (PCS):** Automates human-in-the-loop workflows (leave approvals, PO approvals).
- ✈️ **Engine 3 — Visual Builder Cloud Service (VBCS):** Builds low-code web and mobile applications.

> **Real-World Example:** A manufacturing company uses OIC to connect its on-premise ERP (Oracle EBS) to Oracle Fusion HCM in the cloud, while automating HR onboarding approvals through Process Automation and exposing a self-service employee portal via Visual Builder — all within a single OIC instance.

### ☁️ OIC & Oracle Cloud Infrastructure (OCI)

OIC operates seamlessly within the Oracle Cloud Infrastructure (OCI), leveraging its scalability, reliability, and security. OCI is the backbone of Oracle's cloud offerings, providing high-performance computing, storage, and networking capabilities.

Key OCI capabilities powering OIC:

| Capability | Benefit |
|---|---|
| High Availability | Ensures robust uptime for mission-critical integrations |
| Elastic Scalability | Handles fluctuating workloads without compromising performance |
| Unified Management | Centralized control for monitoring and managing integrations |
| Enhanced Security | Built-in security features protect sensitive data as it flows between systems |

### 🔐 OIC Landing Zone Architecture

To run integrations in Oracle Cloud, you need a secure environment that you can operate efficiently. Oracle Integration is a Cloud Native service designed to address your security requirements. This reference architecture describes the components and concepts that enable you to build hybrid integrations that conform to the landing zone template and meet the security guidance prescribed for Oracle Cloud Infrastructure's CIS Foundation Benchmark.

Oracle Integration Connectivity Agent enables hybrid integrations and a method for exchanging messages between applications in private or on-premises networks and OIC.

> **Real-World Scenario:** A bank deploys OIC with a private endpoint inside an OCI Virtual Cloud Network (VCN). The on-premise core banking system connects through a Connectivity Agent, while the OIC console is accessible only via a bastion host — meeting regulatory compliance.

### 📌 Key OIC Components (Architecture Diagram Mental Model)

\`\`\`mermaid
graph TD
    OCI[Oracle Cloud Infrastructure] --> OIC[Oracle Integration Cloud]
    OIC --> Adapters[Adapters 68+]
    OIC --> Orch[Orchestration Engine]
    OIC --> Process[Process Automation]
    OIC --> Mapper[Data Mapper]
    OIC --> Monitor[Monitoring Dashboard]
    OIC --> Agent[Connectivity Agent]
    
    Adapters --> SaaS[Oracle SaaS Apps]
    Agent --> OnPrem[On-Premise Systems]
\`\`\`

### 🌐 OIC Gen3 — The Current Generation

Oracle Integration Cloud 3 (OIC 3) is the latest iteration of Oracle's Integration Cloud service, designed to provide enhanced capabilities for connecting, automating, and managing business processes. OIC 3 builds upon the foundation of its predecessors with a more refined user interface, improved performance, and additional features tailored to modern enterprise needs.

Names can confuse: ICS was the older label; OIC is the mainstream term and OCI Integration (Gen3) is the current OCI-native generation with project-based lifecycle and messages-per-hour billing.

Gen3 organizes work into projects and deployments: author integrations in dev, deploy artifacts to test and prod, and promote via export/import or CI/CD pipelines.

---

## 🎓 Class 2 · OIC Console Navigation & Dev Setup

### 🖥️ The Five OIC Consoles You Must Know

For Oracle Integration Cloud, there are five consoles you should know.

| # | Console | Purpose |
|---|---|---|
| 1 | **OCI Console** | The main Oracle Cloud Infrastructure dashboard — provision, manage, monitor OIC instances |
| 2 | **OIC Service Console** | The homepage for your OIC instance — entry to all design features |
| 3 | **OIC Designer Console** | Where you build integrations, connections, adapters, lookups |
| 4 | **OIC Monitoring Console** | Track running integrations, errors, activity stream |
| 5 | **OIC Process Console** | Build and manage process automations (approvals, workflows) |

### 🔑 Step-by-Step: Accessing OIC

In the Oracle Cloud Infrastructure Console, open the navigation menu and click Developer Services, then, under Application Integration, click Integration. Next to the Oracle Integration instance you want to access, at the far right, click and select Open console to access the Oracle Integration login page.

**Full Navigation Path:**
1. Login at → \`cloud.oracle.com\`
2. Click **Hamburger Menu** (☰) → **Developer Services**
3. Under **Application Integration** → Click **Integration**
4. Select your **Compartment**
5. Click the **OIC Instance** → Click **Open Console**

> **Real-World Scenario:** On Day 1 at a new company, your manager gives you access. You log in, notice you can see the instance list but get \"Access Denied\" opening the console. This is because a user who creates an instance automatically has the ServiceAdministrator role assigned, but all other users must have the appropriate role assigned for access.

**Fix:** Ask your OCI Admin to assign you the **ServiceDeveloper** role in OCI IAM.

### 🧭 OIC Designer Console — Navigation Pane Explained

The Navigation Pane in the upper left corner provides you with access to all the development features in Oracle Integration Cloud Service.

The home page provides links to the features of Oracle Integration Cloud Service such as Accelerators & Recipes, Recent (Recent Integrations, connections created), My Tasks and Go To tabs.

Here is what each item in the navigation does:

| Menu Item | What It Does | Real Example |
|---|---|---|
| **Integrations** | Processes that utilize connections to implement a business process | EBS → Fusion supplier sync |
| **Connections** | The various connectors to communicate with external applications | REST connection to Salesforce |
| **Lookups** | Cross-reference values of the same attribute when mapping from one system to another | EBS Item Type → Fusion Item Type |
| **Packages** | Group similar integrations — like partitions | All AR integrations in one package |
| **Agents** | Connect to on-premise applications — e.g., if using on-premise ERP/SAP | Connect to on-premise Oracle DB |
| **Libraries** | Functions configured in the Library editor for use in orchestration canvas | Reusable date-format functions |

### ⚙️ Developer Setup Checklist

Quick pre-start checklist: OCI tenancy & IAM roles, endpoints & TLS certs, service accounts/credentials for target systems, and an agent VM if any systems are on-prem.

\`\`\`
✅ OCI Tenancy Created
✅ OIC Instance Provisioned (Standard or Enterprise Edition)
✅ IAM User created with ServiceDeveloper Role
✅ Compartment selected and policies applied
✅ Source and Target system credentials gathered
✅ Connectivity Agent installed (for on-premise systems)
✅ REST/SOAP endpoint URLs and WSDL files collected
✅ SSL certificates installed (for HTTPS endpoints)
\`\`\`

> **Real-World Tip:** In a real project, always use a **Service Account** (a non-personal user) for connections. Using personal accounts causes connection failures when users leave the organization.

---

## 🎓 Class 3 · REST, SOAP & API Concepts in OIC

### 📡 Understanding APIs in the Context of OIC

There are four types of web service APIs: SOAP, REST, XML-RPC, and JSON-RPC, and the most popular are SOAP and REST APIs — used to integrate business applications to the cloud.

### 🔵 REST (Representational State Transfer)

REST is an architectural style. An API is designed to expose certain aspects of an application's business logic on a server, and REST uses URIs.

**REST Key Concepts:**

| Concept | Description | OIC Example |
|---|---|---|
| **Base URL** | Root endpoint of the API | \`https://fusion.oracle.com/fscmRestApi/resources/v1/\` |
| **HTTP Methods** | GET, PUT, POST, DELETE, and PATCH | POST to create supplier, GET to query PO |
| **Payload Format** | JSON, XML, binary, and URL-form-encoded | JSON payload for HCM REST API |
| **Authentication** | Basic authentication, OAuth, and API key authentication | OAuth for Fusion REST API |

> **Real-World Scenario:** You need to create a Purchase Order in Oracle Fusion from a REST call. You configure a REST adapter as the **Trigger** (to receive the inbound call), map the JSON payload to the Oracle Fusion Purchase Order REST API fields, and invoke Fusion's endpoint: \`POST /fscmRestApi/resources/v1/purchaseOrders\`.

### 🟡 SOAP (Simple Object Access Protocol)

SOAP is a protocol. The main idea behind designing SOAP was to ensure that programs built on different platforms and programming languages could exchange data in an easy manner.

SOAP supports WS-Security, which is great at the transport level and a bit more comprehensive than SSL, and more ideal for integration with enterprise-level security tools.

> **When to Use SOAP vs REST in OIC:**
> - **Use SOAP** → When integrating with Oracle EBS (Business Events, legacy web services), Oracle BIP reports, or any enterprise system exposing a WSDL.
> - **Use REST** → When integrating with Oracle Fusion Cloud REST APIs, Salesforce, custom APIs, or modern third-party systems.
> - **Real-World Rule of Thumb:** SOAP is clearly useful for applications like banking interfaces because all transaction features are a must — for example, transferring money from one account to another requires certainty it completes.

### 🔄 REST Adapter in OIC — Deep Dive

The REST Adapter in Oracle Integration Cloud provides a straightforward means of interacting with external RESTful services. Whether you need to consume data from a third-party API or push information to an external system, the REST Adapter simplifies the integration process.

**Configuring REST Adapter:**
To configure the REST Adapter connection in OIC: Drag and drop the REST Adapter onto the integration canvas. Provide the necessary connection details, such as the base URL of the external REST API, authentication credentials, and any required headers.

**OIC REST Adapter as Trigger vs Invoke:**

\`\`\`
MODE:  TRIGGER (Inbound)                 INVOKE (Outbound)
       ─────────────────                 ─────────────────
       External System calls OIC         OIC calls External System
       OIC exposes a REST endpoint       OIC is the REST client
       
       Example:                          Example:
       Mobile app → POST /orders         OIC → POST /fusion/suppliers
       → OIC Integration fires           → Creates supplier in Fusion
\`\`\`

The REST adapter exposes integrations as REST API via configurations of a REST adapter connection trigger. For example, imagine you have an integration that processes customer orders — by using a REST adapter connection trigger, you can expose this integration as a REST API.

### 🔗 SOAP Adapter in OIC

Passing a message received from OIC to an external SOAP endpoint involves receiving the message, transforming or mapping the data, configuring the SOAP connection, invoking the SOAP service, and handling the response. The SOAP adapter can be configured as both TRIGGER or INVOKE connection.

> **Real-World Scenario:** To call Oracle EBS's business event service or BIP report service, you use the SOAP adapter. You provide the WSDL URL, select the operation (e.g., \`processServiceFault\`), and OIC auto-generates the request/response schema for mapping.

### 📊 REST vs SOAP Quick Comparison

| Feature | REST | SOAP |
|---|---|---|
| Protocol | HTTP/HTTPS | XML over HTTP/HTTPS/SMTP |
| Format | JSON, XML | XML only |
| Security | OAuth, API Key, Basic | WS-Security, SSL |
| Speed | Faster, lighter | Heavier due to XML envelope |
| Oracle Use Case | Fusion REST APIs, custom apps | EBS, BIP, legacy Oracle services |
| Bandwidth | SOAP requires more bandwidth and resources than REST | More overhead |

---

# 📦 MODULE 2 — CORE DEVELOPMENT

## 🎓 Class 4 · Orchestrations: Scheduled & App-Driven

### 🎭 What is Orchestration in OIC?

An **Orchestration** in OIC is an integration flow that connects systems, transforms data, and applies business logic. Think of it as a conductor coordinating an orchestra of different systems.

OIC supports two primary orchestration types:

### ⏰ Type 1: Scheduled Orchestration

Scheduled Integration Flows are normally used when we need to process data behind the scenes. It's simply a CRON job that will automatically trigger per a standard or customized schedule, and we can attach your schedule to this type of integration.

This type of integration is used in polling from OIC SFTP service, connecting to third-party systems using an adapter to sense eligible data, writing log or error records on SFTP server, and periodically notifying the status to the business.

> **Real-World Example:** Every night at 2:00 AM, a scheduled integration reads new invoices from an Oracle EBS database table and pushes them to Oracle Fusion Accounts Payable via REST API. No human triggers this — it runs automatically like a cron job.

**Best Practice for Scheduled Integrations:**
Always decouple Scheduling logic with Business logic using an Async Handoff from Scheduled Integration Flows! This will ensure that the scheduler threads are not used for account creation. This is inline with the best practice of decoupling Scheduling with Business logic. Scheduled Orchestrations are meant to serve particular requirements of scheduling flows, and freeing them up using Async-handoff makes the solution scalable and performant when processing large number of requests.

**iCal Scheduling Expressions in OIC Gen3:**

\`\`\`
Run every weekday at 6:00 AM:
FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR;BYHOUR=6;BYMINUTE=0

Run every hour:
FREQ=HOURLY;INTERVAL=1

Run on 1st of every month at midnight:
FREQ=MONTHLY;BYMONTHDAY=1;BYHOUR=0;BYMINUTE=0
\`\`\`

### 🚀 Type 2: App-Driven Orchestration

Real-Time App-Driven Integrations Flows are normally used when we need to immediately sync or expose data when any business event has occurred, and most of the OIC adapters are capable of listening to business events. This pattern is also highly recommended for real-time data sync.

> **Real-World Example:** When a new employee is hired in Oracle HCM (an event fires), an app-driven integration immediately creates that employee's user account in Microsoft Active Directory. This happens in **real time** — within seconds of the hire event.

**App-Driven Flow Types:**

\`\`\`
SYNCHRONOUS:
  Caller → OIC → Target → Response → Caller
  Example: REST API call to OIC → OIC queries Fusion → Returns data

ASYNCHRONOUS:
  Caller → OIC → Acknowledges → OIC processes → Notifies Caller
  Example: EBS fires business event → OIC processes → Sends email
\`\`\`

### 📋 Orchestration Canvas Components

| Action | What It Does | Example |
|---|---|---|
| **Invoke** | Call an external system | Call Fusion REST API to create PO |
| **Assign** | Set a variable value | Assign status = \"APPROVED\" |
| **Switch** | Conditional branching | If ItemType = \"A\" → Route A, else Route B |
| **For Each** | Loop through a collection | Loop through all invoice lines |
| **While** | Loop while condition is true | Keep polling until job completes |
| **Scope** | Group actions with error handling | Wrap critical steps in try/catch |
| **Logger** | Write to OIC activity log | Log \"Processing PO: {PO_Number}\" |
| **Notification** | Send email/notification | Alert ops team on failure |
| **Stage File** | Read/write files in OIC staging | Generate CSV for FBDI upload |
| **Wait** | Pause execution for N seconds | Wait 30 seconds before polling status |

---

## 🎓 Class 5 · OIC Adapters Deep Dive

### 🔌 What is an Adapter?

Oracle Integration includes a set of predefined adapters, which are the types of applications on which you can base your connections. A connection is based on an adapter.

One of the key features is the pre-built adapters that provide seamless connectivity to a wide range of SaaS and on-premises applications. These adapters reduce the complexity of integration projects, allowing businesses to quickly connect their systems without extensive coding.

Adapters list all the adapters available for external communication. Currently, about 68 adapters are offered. If you don't find the desired adapter, you can always use a technology adapter such as REST and SOAP to create a connection.

### 📚 OIC Adapter Categories — Complete Reference

**Category 1: Oracle SaaS Adapters**

| Adapter | Use Case | Key Capability |
|---|---|---|
| **Oracle ERP Cloud Adapter** | Connect to Fusion ERP Finance, SCM | FBDI, Business Events, REST |
| **Oracle HCM Cloud Adapter** | Connect to Fusion HCM | HDL, HCM Extracts, ATOM Feeds |
| **Oracle EBS Adapter** | Connect to Oracle E-Business Suite | Business Events, APIs, DB |
| **Oracle CPQ Adapter** | Configure, Price, Quote | Quote creation events |
| **Oracle Service Cloud** | CX Service / RightNow | Event subscriptions |
| **Oracle Field Service (OFSC)** | Field Service events | Activity/inventory events |

**Category 2: Third-Party SaaS Adapters**

| Adapter | Use Case |
|---|---|
| **Salesforce Adapter** | CRM integration — sync accounts, contacts, opportunities |
| **Workday Adapter** | HR system sync |
| **SAP Adapter** | SAP ERP/S4HANA integration |
| **ServiceNow Adapter** | ITSM ticket management |
| **Concur Adapter** | Expense management |
| **DocuSign Adapter** | e-Signature workflows |

**Category 3: Technology / Generic Adapters**

| Adapter | Use Case | Example |
|---|---|---|
| **REST Adapter** | Any REST API | Salesforce REST, custom API |
| **SOAP Adapter** | Any SOAP/WSDL service | EBS PL/SQL web service |
| **FTP/SFTP Adapter** | File transfers | Upload FBDI files to Oracle UCM |
| **Oracle DB Adapter** | Oracle Database operations | Read/write EBS tables |
| **File Adapter** | Process local files | Read CSV, write XML |
| **Email Adapter** | Send emails | Send error notification emails |
| **Microsoft Adapter** | Office 365, Teams | Post to Teams channel |
| **OCI Object Storage** | Cloud file storage | Upload output files to S3-like storage |

**Category 4: Social/Messaging Adapters**
Connections are the various connectors that can be utilized to communicate with external applications. Communication can be done with conventional systems like File, FTP, etc., and also with new social media and other applications, like LinkedIn, Facebook, Twitter, Evernote, etc.

### 🔧 How to Create a Connection in OIC

\`\`\`
Step 1: Navigate to Integrations → Connections → Create
Step 2: Search for adapter type (e.g., \"REST\", \"ERP Cloud\", \"EBS\")
Step 3: Enter connection name (Naming Convention: ENV_SYSTEM_DIRECTION)
         Example: DEV_FUSION_INVOKE, PROD_EBS_TRIGGER
Step 4: Fill in:
         - Connection URL (Base URL)
         - Security Policy (Basic Auth / OAuth / JWT)
         - Credentials (username/password or Client ID/Secret)
Step 5: Click \"Test\" → Should show \"100% — Successful\"
Step 6: Save & Close
\`\`\`

> **Real-World Naming Convention:**
> \`[ENV]_[SYSTEM]_[VERSION]\` → \`PROD_FUSION_ERP_V1\`, \`DEV_EBS_SUPPLIER_V1\`

### 🛡️ Connectivity Agent — Connecting On-Premise Systems

The connectivity agent provides a secure connection between on-premise systems like Oracle EBS, Peoplesoft, Siebel and OIC. It also enables connecting to on-premise file server or a database. You need not open any ports on the on-premises system for communication. All communication is secured using SSL.

The agent does not listen on any ports and communicates outbound on port 443. The network must allow egress to OIC instance port 443. The agent ensures your on-premises systems can live in harmony with the cloud.

> **Real-World Setup:** You have Oracle EBS R12 on-premise. To connect it to OIC:
> 1. Install the OIC Connectivity Agent on a server in your DMZ
> 2. From the OCI console, select compute shapes with minimum of 8 GB RAM to install the connectivity agent
> 3. Register the agent with OIC console
> 4. All traffic flows out on port 443 (no inbound firewall rules needed)

---

## 🎓 Class 6 · Data Mapping, XSL & Lookups

### 🗺️ Data Mapping in OIC

Every integration needs data mapping — the process of transforming source data fields to target data fields. OIC provides a **Visual Data Mapper** with drag-and-drop capabilities.

**Mapping Types in OIC:**

| Type | Description | Example |
|---|---|---|
| **Direct Mapping** | Source field → Target field directly | \`EBS.SupplierName\` → \`Fusion.SupplierName\` |
| **XSL Expression** | Transform using XSL functions | Convert date format \`yyyy-MM-dd\` → \`dd-MON-yyyy\` |
| **Conditional** | \`if/then/else\` logic in mapper | If \`Status = \"A\"\` → Map \"Active\", else \"Inactive\" |
| **Lookup Reference** | Cross-reference table values | \`EBS.ItemType = \"FG\"\` → \`Fusion.ItemType = \"Finished Goods\"\` |
| **Concat** | Combine fields | \`FirstName + \" \" + LastName\` → \`FullName\` |
| **Substring** | Extract part of a string | First 10 chars of description |

### 🧮 XSL Functions You Must Know

\`\`\`xsl
<!-- String Functions -->
concat($FirstName, ' ', $LastName)     → Join strings
substring($field, 1, 10)               → First 10 chars
upper-case($status)                     → UPPERCASE
lower-case($email)                      → lowercase
translate($val, 'ABC', 'abc')          → Character replace
normalize-space($notes)                → Trim whitespace

<!-- Date Functions -->
xp20:format-dateTime($date, '[Y0001]-[M01]-[D01]')
                                       → Format date
current-dateTime()                     → Current timestamp

<!-- Numeric Functions -->
number($amount) * 1.18                 → Calculate with tax
format-number($amount, '##.00')        → Format as decimal

<!-- Conditional Logic -->
if (string-length($phone) > 0)         → Check if not empty
  then $phone
  else 'N/A'
\`\`\`

> **Real-World Scenario:** EBS sends dates in format \`01-JAN-2024\`, but Fusion expects \`2024-01-01\`. You write:
> \`\`\`xsl
> xp20:format-dateTime(
>   xs:dateTime(concat(substring($EBS_Date,8,4),'-',
>   translate(substring($EBS_Date,4,3),'JANFEBMARAPRMAYJUNJULAUGSEPOCTNOVDEC','010203040506070809101112'),
>   '-',substring($EBS_Date,1,2),'T00:00:00')),
>   '[Y0001]-[M01]-[D01]'
> )
> \`\`\`

### 🔍 Lookups in OIC

Lookups are a bit like DVMs in SOA Suite — they can cross-reference values of the same attribute/element when mapping from one system to another.

**Creating a Lookup Table:**

\`\`\`
Example: EBS Department Code → Fusion Cost Center

EBS Code  | Fusion Cost Center
----------|-------------------
IT_DEPT   | 1001
HR_DEPT   | 1002
FIN_DEPT  | 1003
MFG_DEPT  | 1004
\`\`\`

**Using Lookup in Mapper:**
\`\`\`xsl
icsutil:lookupValue('EBS_TO_FUSION_DEPT', 'EBS_DEPT_CODE', $departmentCode, 'FUSION_CC', 'UNKNOWN')
\`\`\`

> **Real-World Scenario:** EBS stores country codes as \"US\", \"UK\", \"IN\" while Fusion expects \"United States\", \"United Kingdom\", \"India\". Build a lookup table and reference it in your mapper so every country code is correctly translated.

### 📘 Best Practices for Mapping

1. **Always handle null values** — use \`string-length()\` or \`if\` to check before mapping
2. **Use Lookups for code translations** — don't hardcode translations in XSL
3. **Test mapping with sample payloads** — use the OIC mapper test panel
4. **Document your mapping** — use comments in XSL for complex transformations
5. **Re-use JavaScript functions** — Functions configured in the Library editor page can be used in the orchestration canvas and also to export/import metadata

---

## 🎓 Class 7 · Error Handling & Monitoring

### 🛡️ Error Handling Framework in OIC

Implement global fault handlers or fault policies. Use \`raiseError\`, \`terminate\`, and \`callback\` strategically.

OIC provides three levels of error handling:

**Level 1: Global Error Handler**
Catches unhandled exceptions at the integration level — your \"last resort\" handler.

**Level 2: Scope-Level Error Handler**
OIC provides scope feature, where a set of activities can be placed inside a scope and associated with one or more exception handlers. Any exception within the scope will trigger the exception handler.

**Level 3: Business Error vs System Error**

| Error Type | When it Happens | Handling Strategy |
|---|---|---|
| **Business Error** | Data validation fails (invalid PO number) | Re-route to error queue, notify business user |
| **System Error** | Target system down (connection timeout) | Retry 3 times, then park in error table |
| **Mapping Error** | Null value in required field | Default values, data quality check |
| **Runtime Error** | OIC engine failure | Automatic resubmission from monitoring |

### 🅿️ The Parking Lot Pattern — Advanced Error Handling

The parking lot pattern uses an ATP table for advanced error handling along with OIC, implementing automated error resubmissions with payload corrections.

\`\`\`
FLOW: Request Persister → ATP Table → Scheduled Dispatcher → Async Processor

1. PERSISTER: Inbound request arrives → Store in ATP table (STATUS='NEW')
2. DISPATCHER: Scheduled job reads records → Dispatches to processor
3. PROCESSOR: Attempts target invoke → Updates STATUS to 'PROCESSED' or 'ERROR'
4. RETRY: Records with 'ERROR_RETRY' status are re-processed automatically
\`\`\`

The Parking Lot pattern uses an ATP table to store request metadata and status information.

> **Real-World Scenario:** Your Fusion ERP goes down for maintenance during a peak business hour. Instead of losing thousands of incoming purchase order requests, the parking lot pattern stores them all in an ATP table. When Fusion comes back online, the dispatcher automatically processes all parked records in sequence.

### 📊 OIC Monitoring Console — Key Dashboards

OIC's real-time monitoring and analytics capabilities provide valuable insights into the performance and health of integrations. This ensures that any issues can be promptly identified and resolved, minimizing downtime and maintaining business continuity.

**Monitoring Navigation:**
\`OIC Console → Observability → Instances / Errors / Activity Stream\`

| Monitor View | Shows | Action |
|---|---|---|
| **Integration Instances** | All running/completed/failed flows | View details, resubmit, abort |
| **Errors** | All failed instances grouped | Bulk resubmit, download error report |
| **Activity Stream** | Step-by-step execution log | Debug exactly where it failed |
| **Dashboards** | Message count, success rate charts | Business reporting on integration health |
| **Tracking** | Business identifiers (e.g., PO number) | Track specific transactions |

**Setting Up Business Tracking:**
\`\`\`
In Integration → Edit → Tracking
Add tracking fields: e.g., PO_NUMBER, SUPPLIER_ID, STATUS
These become searchable in Monitoring → Tracking dashboard
\`\`\`

Use on-demand tracing for troubleshooting. Avoid enabling in production for performance reasons.

Set up monitoring and alerting mechanisms to proactively monitor the health, performance, and availability of the integrations within OIC. Utilize built-in monitoring capabilities provided by OIC or integrate with external monitoring tools. Configure alerts and notifications to be informed about any potential issues, errors, or performance degradation in real time.

---

# 📦 MODULE 3 — EBS INTEGRATION PATTERNS

## 🎓 Class 8 · EBS Adapter Configuration & API Patterns

### 🏭 What Is Oracle EBS (E-Business Suite)?

Oracle E-Business Suite (EBS) is Oracle's comprehensive on-premise ERP. It covers modules including:
- **AP (Accounts Payable)**
- **AR (Accounts Receivable)**
- **GL (General Ledger)**
- **PO (Purchasing)**
- **INV (Inventory)**
- **WIP (Work in Process)**
- **HR (Human Resources)**

### 🔌 Configuring the EBS Adapter in OIC

**Prerequisites:**
1. OIC Connectivity Agent installed on-premise (or in same network as EBS)
2. EBS hostname, port, and credentials
3. EBS responsibilities with appropriate access
4. Business Events enabled in EBS

**EBS Adapter Configuration Steps:**

\`\`\`
OIC Console → Connections → Create → Search \"Oracle E-Business Suite\"

Connection Details:
─────────────────
Connection URL:  http://[EBS_HOST]:[PORT]/webservices/SOAProvider/
Security Policy: Basic Authentication
Username:        [EBS_SERVICE_USER]
Password:        [EBS_SERVICE_PASSWORD]
Agent:           [Your OIC Agent Name]

Click Test → Must show 100% → Save
\`\`\`

### 📡 EBS Integration API Patterns

**Pattern 1: EBS as TRIGGER — Business Events**

When EBS adapter is configured as a trigger connection, it can receive Business events from EBS. The required events can be selected by product Family/Product combination.

\`\`\`
EBS Business Event Flow:
────────────────────────
EBS Action (Save PO)
    ↓
Business Event Fires (oracle.apps.po.event.xmlpo)
    ↓
Connectivity Agent picks up the event
    ↓
OIC Integration Triggered
    ↓
Process/Transform/Route to Target System
\`\`\`

**Available EBS Business Events (Common):**

| Event | Module | Trigger |
|---|---|---|
| \`oracle.apps.po.event.xmlpo\` | Purchasing | PO Approved |
| \`oracle.apps.ar.event.create_customer\` | AR | Customer Created |
| \`oracle.apps.ap.event.invoiceapproved\` | AP | Invoice Approved |
| \`oracle.apps.inv.event.lotreceipt\` | Inventory | Lot Receipt |
| \`oracle.apps.per.employee.update\` | HR | Employee Updated |
| \`oracle.apps.wip.event.complete\` | WIP | WIP Job Completion |

**Pattern 2: EBS as INVOKE — PL/SQL APIs**

OIC can invoke EBS through:
1. **EBS PL/SQL Web Services** — SOAP-based wrapper around PL/SQL packages
2. **Oracle Integration Repository APIs** — Standard EBS APIs
3. **EBS Database Tables** (via Oracle DB Adapter) — Direct table insert for staging

> **Real-World Example:** When a new supplier is approved in Oracle Fusion, OIC invokes the EBS supplier creation API (\`AP_VENDOR_PUB_PKG.Create_Vendor\`) to replicate the supplier record into EBS.

**Pattern 3: EBS Open Interface Tables (Staging Pattern)**

\`\`\`
External Data → OIC → EBS Interface/Staging Table → EBS Standard Import Program
               (via DB Adapter)    (AP_INVOICES_INTERFACE)    (Payables Open Interface)
\`\`\`

> **Real-World Scenario:** You receive vendor invoices from a third-party scanning system as JSON. OIC transforms the JSON, inserts records into \`AP_INVOICES_INTERFACE\` and \`AP_INVOICE_LINES_INTERFACE\`, then submits the **Payables Open Interface Import** concurrent program.

---

## 🎓 Class 9 · FBDI & File-Based Integration Patterns

### 📁 What Is FBDI?

The ERP product family has a specific file format called File Based Data Integration (FBDI) used for all data imports.

You can use FBDI to import data from external sources to interface tables and then to the application tables in Oracle Fusion Cloud Applications. This pattern recommends storing the data in an intermediate stage before processing it from the staging database to the Oracle Fusion Cloud ERP. This allows you to perform any complex transformation and validation rules against the data.

### 📂 FBDI End-to-End Process

The steps for importing data into Oracle Fusion Cloud Applications using FBDI are:
1. Download the appropriate Microsoft Excel spreadsheet templates from your source and enter the required data.
2. Run macros in the template to generate the comma-separated values (CSV) files used during the import process.
3. Combine the CSV files into a compressed (ZIP) archive so that they can be imported together.
4. Upload the ZIP archive to the designated location.
5. Use the Load Interface File for Import Process to move the data into the application tables.

**OIC-Automated FBDI Flow:**

\`\`\`
Step 1: OIC reads source data (EBS table / FTP file / REST API)
   ↓
Step 2: OIC transforms data → maps to FBDI CSV format
   ↓
Step 3: OIC uses \"Stage File\" action → writes CSV content
   ↓
Step 4: OIC zips the CSV files
   ↓
Step 5: OIC calls Oracle ERP Cloud Adapter → \"Import Bulk Data\" operation
         → Uploads ZIP to Universal Content Management (UCM)
   ↓
Step 6: OIC submits the ESS (Enterprise Scheduling Service) job
         (e.g., \"Load Interface File for Import\")
   ↓
Step 7: OIC polls for job completion (while loop + Wait action)
   ↓
Step 8: OIC reads callback → checks for errors → sends notification
\`\`\`

This use case uses Oracle Integration (OIC) and ERP Cloud Import Bulk Data services with File-based Data Integration (FBDI) compliant files. The goal is to import ERP data such as account payable invoices using processes in ERP Cloud.

### 🔑 Key FBDI Templates

| Business Object | FBDI Template | Import Program |
|---|---|---|
| **AP Invoices** | \`ApInvoiceImportTemplate.xlsm\` | Payables Open Interface Import |
| **GL Journal** | \`GlJournalImportTemplate.xlsm\` | Import Journals |
| **Customers** | \`RaCustomerImportTemplate.xlsm\` | Import AutoInvoice |
| **Suppliers** | \`ApSupplierImportTemplate.xlsm\` | Supplier Import |
| **Assets** | \`FaFbdiTemplate.xlsm\` | Create Assets Process |
| **Inventory Items** | \`EgpImportItemsTemplate.xlsm\` | Import Items |

> **Real-World Scenario:** An HR team receives a spreadsheet of 5,000 new employees from a subsidiary system. Instead of manual entry, OIC reads the file from SFTP, maps columns to the FBDI template format, generates the CSV, zips it, uploads to UCM, and triggers the Fusion Payroll FBDI import — all automatically at 11:00 PM nightly.

### 📊 FBDI vs HDL vs REST — When to Use What?

HCM Extracts are batch oriented, specialized tools for extracting data from Oracle Human Capital Management (HCM). BIP Publisher should be the last resort, only in batch mode and never synchronously. Generally: if you need the data immediately (synchronously) and the amount of data is low (100s of rows, retrievable in less than 2.5 minutes), then REST APIs are the approach you should take. If your data is large, e.g., several thousand rows, use one of the batch-oriented approaches. Do not use REST APIs for exporting large amounts of data.

| Method | Volume | Timing | Use Case |
|---|---|---|---|
| **REST API** | Low (< 500 records) | Real-time | Create single PO, query one supplier |
| **FBDI** | High (1000s of records) | Batch/Scheduled | Bulk invoice load, asset load |
| **HDL** | High (HCM data) | Batch | Bulk employee creation |
| **HCM Extracts** | Large | Batch | Extract HCM data outbound |
| **BIP** | Large reporting | Batch | Complex reports only |

---

# 📦 MODULE 4 — FUSION INTEGRATION

## 🎓 Class 10 · Fusion REST APIs & OIC Connection

### 🌐 Oracle Fusion REST API Overview

Use the REST APIs integration option if some of your business processes require real-time updates to your supplier data. A comprehensive set of REST APIs is available for Finance Business Objects and architectures of integrating systems to view, create, update, or delete records for their real-time integration requirements.

**Oracle Fusion REST API Base URL Structure:**
\`\`\`
https://[FUSION_HOST]/fscmRestApi/resources/[VERSION]/[BUSINESS_OBJECT]

Examples:
https://[host]/fscmRestApi/resources/v1/purchaseOrders
https://[host]/fscmRestApi/resources/v1/suppliers
https://[host]/fscmRestApi/resources/v1/invoices
https://[host]/hcmRestApi/resources/v1/workers
https://[host]/hcmRestApi/resources/v1/emps
\`\`\`

**REST API Operations:**

| Operation | HTTP Method | Example |
|---|---|---|
| **Create** | POST | Create new Purchase Order |
| **Read/Query** | GET | Get supplier by supplier number |
| **Update** | PATCH | Update employee phone number |
| **Delete** | DELETE | Delete a draft PO line |
| **Upsert** | PUT | Full replace of a resource |

> **Important Limit:** When performing POST operations, limit the number of records to a maximum of 500. If any of the operations (Get, Patch, Post, etc.) are not supported, please check the other alternate options like SOAP Services and FBDI.

### 🔧 Configuring Oracle ERP Cloud Connection in OIC

\`\`\`
OIC → Connections → Create → \"Oracle ERP Cloud\"

Configuration:
──────────────
Connection URL:    https://[FUSION_HOST]
Security Policy:  Username Password Token

Authentication:
  Username:  [FUSION_SERVICE_ACCOUNT]
  Password:  [PASSWORD]
  
OR use OAuth 2.0:
  Client ID:      [IDCS Client ID]
  Client Secret:  [IDCS Client Secret]
  Token URL:      https://[IDCS_HOST]/oauth2/v1/token

Test → Save
\`\`\`

### 🎯 Fusion ERP Adapter Capabilities

The OIC adapter is capable of interacting with Fusion via: FBDI, extracts, and events.

| Capability | Description | Use Case |
|---|---|---|
| **Business Events** | Subscribe to ERP events | PO approved → sync to EBS |
| **Import Bulk Data (FBDI)** | Upload FBDI ZIP to UCM | Bulk invoice import |
| **Query/Update** | REST API CRUD | Real-time supplier query |
| **Submit ESS Job** | Run background processes | Trigger GL journal import |
| **Query on Demand** | BIP reports via API | Extract aging report data |

> **Real-World Scenario:** A supply chain manager approves a PO in Oracle Fusion. A business event fires (\`oracle.apps.prc.po.am.impl.PoHeaderAMImpl\`). OIC captures this event, queries the PO details via Fusion REST API, transforms the data, and pushes it to the supplier portal in real time.

---

## 🎓 Class 11 · HCM HDL, Extracts & Financial Integration

### 👥 Oracle HCM Data Loader (HDL) — Deep Dive

HDL (HCM Data Loader) is the most efficient and recommended approach for bulk data loads.

You can use OIC HCM Cloud Adapter to load Business Objects into HCM using HDL. There are many different scenarios in an HCM integration project where we have to use HDL import e.g., from keeping Work Structure in sync between HCM and other systems.

**HDL File Format:**
\`\`\`
METADATA|Worker|PersonNumber|EffectiveStartDate|NameType|FirstName|LastName
MERGE|Worker|EMP001|2024-01-01|GLOBAL|John|Doe
MERGE|Worker|EMP002|2024-01-01|GLOBAL|Jane|Smith
\`\`\`

**HDL Business Objects Commonly Used:**

| Business Object | Purpose |
|---|---|
| **Worker** | Create/update employee records |
| **Assignment** | Employee job assignment, position |
| **PersonAddress** | Employee address |
| **PersonPhone** | Employee phone |
| **PersonEmail** | Employee email |
| **WorkRelationship** | Worker-employer relationship |
| **Salary** | Compensation data |
| **BankAccount** | Payroll bank details |

### 🔄 OIC HDL Integration Flow

OIC Process Will Pick the file from external FTP at Schedule time, upload in UCM, and Kick Start HCM HDL process to load and import data.

\`\`\`
HDL Integration Architecture:
─────────────────────────────
1. SOURCE: FTP / EBS / DB / External System
   ↓
2. OIC reads source data (FTP Adapter / DB Adapter)
   ↓
3. OIC transforms data → generates HDL-formatted content
   (Using Stage File Write action)
   ↓
4. OIC HCM Adapter → \"Import Bulk Data\" → Upload to UCM
   ↓
5. OIC invokes \"HCM Data Loader\" process
   ↓
6. OIC polls for import completion (while loop)
   ↓
7. OIC reads import report → success/error notification
\`\`\`

For working with HDL, you can use stage file action to generate the delimited data file using a business object template file obtained from Oracle HCM Cloud. You can check the status of the HDL either in the same integration by checking for the status in a loop or in a different integration by storing the process ID in a DB/ATP and checking for the status based on that process ID.

### 📤 HCM Extracts — Outbound Data

This is the most simple pattern for outbound integration using HCM Extract. Cloud HCM provides HCM Extract as recommended utility for all file-based extracts, with multiple capabilities from performance and delivery standpoint.

**Common HCM Extract Use Cases:**

| Extract | Output | Target System |
|---|---|---|
| **Payroll Extract** | NACHA/Direct Deposit file | Bank ACH system |
| **Employee Directory** | Employee list CSV | Active Directory / LDAP |
| **Benefits Extract** | Benefit enrollment data | Insurance carrier |
| **Time & Labor** | Time entries | Payroll processor |
| **Organizational Hierarchy** | Org chart data | Reporting system |

### 💰 Oracle Fusion Financials Integration Patterns

**GL Journal Integration:**
You can integrate Oracle General Ledger data from the Oracle ERP Cloud with your Oracle Enterprise Performance Management Cloud application if you use the Oracle Fusion Cloud ERP Release 11 or higher.

\`\`\`
GL Journal FBDI Flow:
──────────────────────
Source (Legacy GL / EBS) 
   → OIC reads journal data
   → Transforms to GlJournalImportTemplate format
   → Generates CSV (Journal Batch, Journal Headers, Journal Lines)
   → Zips → Uploads to Fusion UCM
   → Submits \"Import Journals\" ESS job
   → Fusion GL processes journals
   → OIC monitors and reports
\`\`\`

---

# 📦 MODULE 5 — ADVANCED TOPICS

## 🎓 Class 12 · OIC Gen3 Features & Best Practices

### 🆕 What's New in OIC Gen3?

Key technical highlights include working with the OIC Factory API, deploying and versioning projects in OIC Gen3, integrating with OCI Generative AI, and invoking Oracle Visual Builder within integration flows.

**OIC Gen3 Key Features:**

| Feature | Description | Benefit |
|---|---|---|
| **Project-Based Structure** | Author integrations in dev, deploy artifacts to test and prod | CI/CD lifecycle management |
| **Messages/Hour Billing** | Pay per message consumed | Cost-efficient for variable workloads |
| **AI-Assisted Mapping** | AI-driven data mapping | Faster development |
| **Gen AI Integration** | Connect to OCI Generative AI | AI-powered workflows |
| **Factory API** | Manage integrations via REST API | Automation of deployment |
| **Enhanced Debugging** | Advanced designtime debugging | Faster troubleshooting |
| **File Server REST API** | File Server REST API capabilities | Programmatic file management |

### 🏗️ Gen3 Project Structure Best Practices

\`\`\`
PROJECT: [ProjectName]
├── Connections/
│   ├── FUSION_ERP_CONN
│   ├── EBS_TRIGGER_CONN
│   └── EMAIL_NOTIF_CONN
├── Integrations/
│   ├── EBS_PO_TO_FUSION_V1
│   ├── FUSION_SUPPLIER_SYNC_V1
│   └── NIGHTLY_GL_JOURNAL_V1
├── Lookups/
│   ├── ITEM_TYPE_MAPPING
│   └── DEPT_CODE_MAPPING
└── Libraries/
    ├── DATE_UTILS
    └── STRING_UTILS
\`\`\`

### ✅ OIC Gen3 Best Practices — Complete Reference

Store sensitive details (usernames, passwords, tokens) in the OIC Vault instead of hardcoding them.

Use \`stageFile\`, \`assign\`, and custom logs to track transactions. Clean up logs periodically.

For data synchronization, schedule integrations should be lean, time-boxed, and monitored.

Avoid large payloads in App-Driven Flows — split or paginate large data loads to avoid memory/timeout issues.

For Oracle SaaS, prefer FBDI bulk loads or REST APIs to standard SOAP services.

**Complete Best Practices Checklist:**

\`\`\`
DESIGN BEST PRACTICES:
✅ Use naming conventions: [ENV]_[MODULE]_[DIRECTION]_V[N]
✅ Separate connection creation from integration development
✅ Store credentials in OIC Vault (never hardcode)
✅ Use Lookups for code cross-references
✅ Implement retry logic for all outbound calls
✅ Add tracking fields for business identifiers
✅ Use async handoff from scheduled flows
✅ Paginate large REST API responses
✅ Handle null values in all mappings

DEPLOYMENT BEST PRACTICES:
✅ Use Projects in Gen3 for lifecycle management
✅ Tag integrations with version numbers
✅ Export/import via OIC Factory API for CI/CD
✅ Test in DEV → Promote to TEST → Deploy to PROD
✅ Never make changes directly in PROD

MONITORING BEST PRACTICES:
✅ Enable business tracking for all integrations
✅ Set up email alerts for failed instances
✅ Use on-demand tracing only in DEV/TEST
✅ Review error dashboard daily
✅ Set up parking lot for high-volume systems
\`\`\`

---

## 🎓 Class 13 · APEX + OIC Integration Patterns

### 🖥️ What Is Oracle APEX?

Oracle APEX (Application Express) is a low-code web application development platform running on Oracle Database. It creates web and mobile apps with minimal coding.

**Why Integrate APEX with OIC?**

| Scenario | Why OIC is Needed |
|---|---|
| APEX form submits data to ERP | OIC orchestrates ERP API calls |
| APEX dashboard shows real-time ERP data | OIC exposes REST APIs that APEX calls |
| APEX approval → triggers integrations | OIC listens for APEX REST trigger |
| APEX custom app extends Fusion | OIC bridges APEX to Fusion REST |

### 🔌 APEX → OIC Integration Pattern

**Pattern: APEX Calls OIC REST Trigger**

\`\`\`
APEX Application
   ↓ (APEX_WEB_SERVICE.REST_REQUEST)
OIC Integration (REST Trigger Exposed)
   ↓
OIC Orchestrates Business Logic
   (Call Fusion, EBS, DB, Email)
   ↓
OIC Returns Response to APEX
   ↓
APEX Displays Result to User
\`\`\`

**Exposing OIC as REST API for APEX:**

\`\`\`javascript
// In APEX → PL/SQL Block or REST Source:
DECLARE
  l_response CLOB;
BEGIN
  l_response := APEX_WEB_SERVICE.REST_REQUEST(
    p_url         => 'https://[OIC_HOST]/ic/api/integration/v1/flows/rest/[INTEGRATION_NAME]/1.0/[RESOURCE]',
    p_http_method => 'POST',
    p_body        => '{\"supplierId\": \"12345\", \"action\": \"CREATE\"}',
    p_credential_static_id => 'OIC_BASIC_CRED'
  );
  -- Process response
END;
\`\`\`

**Pattern: OIC Calls APEX REST API**

\`\`\`
OIC Integration Trigger (Event / Schedule)
   ↓
OIC REST Adapter (Invoke APEX REST API)
   → POST /ords/[SCHEMA]/[MODULE]/create_record
   ↓
APEX REST Handler processes data
   ↓
APEX DB stores record
   ↓
OIC gets response (201 Created)
\`\`\`

> **Real-World Scenario:** A company builds a custom APEX-based vendor self-service portal. When a vendor submits their details via the APEX form, it calls an OIC REST API. OIC validates the data, creates the supplier in Fusion Procurement via REST, sends a welcome email, and returns a confirmation to APEX — all in one seamless flow.

OIC can be used to create a REST API for an Autonomous Transaction Processing database, acting as a 'drag & drop API builder' connecting APEX and backend systems.

---

# 📦 MODULE 6 — REAL-WORLD PROJECT

## 🎓 Class 14 · End-to-End EBS → Fusion Architecture

### 🏗️ Project Overview: EBS-to-Fusion Migration Integration Hub

A real-world scenario many organizations face: **Running EBS and Fusion in parallel during migration.** Data must flow bidirectionally and stay in sync.

### 📐 Architecture Blueprint

\`\`\`mermaid
graph TD
    subgraph OIC_HUB[INTEGRATION HUB - OIC Gen3]
        EBS_FUSION[EBS to Fusion Flows]
        FUSION_EBS[Fusion to EBS Flows]
        ERROR[Error Management]
        MONITOR[Monitoring & Alerting]
    end
    
    EBS[Oracle EBS On-Prem] <--> Agent[Connectivity Agent]
    Agent <--> OIC_HUB
    OIC_HUB <--> Fusion[Oracle Fusion Cloud]
    
    EBS_FUSION --> PO_Sync[PO Sync]
    EBS_FUSION --> Item_Master[Item Master]
    FUSION_EBS --> Supplier_Master[Supplier Master]
    FUSION_EBS --> GL_Journals[GL Journals]
\`\`\`

---

# ⚙️ INTEGRATIONS GROUP A — EBS TO X (INT-01 to INT-08)

### INT-01 · EBS PO → Email Notification
**Business Requirement:** When a Purchase Order is approved in EBS, send an automated email notification to the buyer and vendor.

### INT-02 · EBS Supplier → Fusion Supplier
**Business Requirement:** Sync approved suppliers from Oracle EBS to Oracle Fusion Procurement in real time.

\`\`\`mermaid
sequenceDiagram
    participant EBS as Oracle EBS (On-Prem)
    participant Agent as Connectivity Agent
    participant OIC as OIC Integration
    participant Fusion as Oracle Fusion Cloud
    
    EBS->>EBS: Supplier Approved Event
    EBS->>Agent: Capture Business Event
    Agent->>OIC: Trigger Integration (App-Driven)
    OIC->>OIC: Map EBS Fields to Fusion Schema
    OIC->>Fusion: GET /suppliers (Check Existence)
    
    alt Supplier Exists
        OIC->>Fusion: PATCH /suppliers/{id} (Update)
    else Supplier New
        OIC->>Fusion: POST /suppliers (Create)
    end
    
    Fusion-->>OIC: 201 Created / 200 OK
    OIC->>EBS: Update EBS Custom Table with Fusion ID
    OIC-->>EBS: Email Notification (Success/Failure)
\`\`\`

### INT-03 · EBS AP Invoice → Payment System
### INT-04 · EBS Item Master → Fusion Product Hub
### INT-05 · EBS BOM → External Manufacturing System
### INT-06 · EBS Inventory Transaction → Data Warehouse
### INT-07 · EBS Customer → Salesforce CRM
### INT-08 · EBS WIP Completion → Quality System

---

# ⚙️ INTEGRATIONS GROUP B — FUSION TO X (INT-09 to INT-15)

### INT-09 · Fusion HCM Employee → Active Directory
### INT-10 · Fusion GL Journal → External Reporting
### INT-11 · Fusion PO → Supplier Portal
### INT-12 · Fusion Invoice → AP Automation
### INT-13 · Fusion Project → Time & Labor
### INT-14 · Fusion Payroll → Bank ACH File
### INT-15 · Fusion Supplier Invoice → EBS Legacy

---

# ⚙️ INTEGRATIONS GROUP C — FILE-BASED FBDI/HDL (INT-16 to INT-20)

### INT-16 · Bulk Employee Load via HDL
### INT-17 · Bulk Customer Load via FBDI
### INT-18 · Vendor Master Bulk Update FBDI
### INT-19 · Asset Load to Fusion FA via FBDI
### INT-20 · GL Balance Load via FBDI Journal

---

# ⚙️ INTEGRATIONS GROUP D — REST API (INT-21 to INT-25)

### INT-21 · Fusion REST → Create Purchase Order
### INT-22 · Fusion REST → Query Supplier Balance
### INT-23 · Third-Party REST → Fusion Service Request
### INT-24 · Fusion REST → Custom APEX App
### INT-25 · OIC REST Trigger → Mobile App

---

# ⚙️ INTEGRATIONS GROUP E — SCHEDULED & DB (INT-26 to INT-30)

### INT-26 · Scheduled DB → Fusion Sync
### INT-27 · Oracle DB Adapter → EBS Table → File
### INT-28 · Cross-System Customer Deduplication
### INT-29 · Scheduled Fusion Extract → FTP/S3
### INT-30 · PO Status Webhook → Teams/Slack

---

# 📋 APPENDIX — MASTER REFERENCE TABLES

### 🗺️ Complete OIC Adapter Decision Matrix
### 🔐 OIC Security Reference
### ⚡ OIC Performance Quick Reference
### 🎯 OIC Certification Path
### 📚 Official Oracle Learning Resources
### 🔢 Message Count Reference (OIC Billing)

---

> 📌 **Final Trainer Note:** Run a 2-week PoC on a single business flow to validate latency, error modes, and license sizing before full-scale implementation. Start small, learn the platform deeply, then scale. OIC rewards developers who understand the \"why\" behind each pattern, not just the \"how.\"
`;
