// Edit roles, categories, bullets, and project references here. The homepage and full timeline share this data.
const portfolioExperience = {
  "projects": {
    "recovery": {
      "title": "Disaster Recovery Data Center",
      "url": "projects/disaster-recovery-infrastructure.html"
    },
    "modernization": {
      "title": "Enterprise Network Hardware Modernization",
      "url": "projects/network-hardware-upgrade.html"
    },
    "relocation": {
      "title": "Head Office IT Infrastructure Relocation",
      "url": "projects/head-office-relocation.html"
    },
    "access": {
      "title": "Enterprise Wired 802.1X Network Access Control",
      "url": "projects/network-access-security.html"
    },
    "backups": {
      "title": "Automated Network Configuration Backups",
      "url": "projects/automated-network-backups.html"
    },
    "wireless": {
      "title": "Enterprise Wireless Migration from Cisco to Sophos",
      "url": "projects/wireless-infrastructure-migration.html"
    },
    "monitoring": {
      "title": "SolarWinds Monitoring Reimplementation",
      "url": "projects/centralized-network-monitoring.html"
    },
    "endpoint": {
      "title": "Enterprise Endpoint Modernization and Deployment",
      "url": "projects/endpoint-modernization.html"
    },
    "directory": {
      "title": "Active Directory Infrastructure Migration",
      "url": "projects/active-directory-migration.html"
    },
    "branches": {
      "title": "Multi-Branch Network Deployment and Relocation",
      "url": "projects/branch-network-modernization.html"
    },
    "fmc": {
      "title": "Cisco Firepower Management Center Restoration",
      "url": "projects/firewall-management-center-restoration.html"
    },
    "vendors": {
      "title": "Third-Party Banking Systems Connectivity",
      "url": "projects/third-party-banking-connectivity.html"
    },
    "remote": {
      "title": "Enterprise Remote Access VPN and MFA",
      "url": "projects/remote-access-vpn.html"
    },
    "voice": {
      "title": "Head Office Network Segmentation and IP Telephony",
      "url": "projects/network-segmentation-telephony.html"
    },
    "firewalls": {
      "title": "Enterprise Firewall and Network Security",
      "url": "projects/firewall-modernization.html"
    }
  },
  "roles": [
    {
      "id": "systems-administrator",
      "title": "Systems Administrator",
      "employer": "Ministry of ICT",
      "start": "2015-01",
      "end": "2017-12",
      "specialization": "Government systems, endpoints, and network support",
      "summary": "Supported government and health-service offices through endpoint deployment, network connectivity, and preventive maintenance.",
      "tags": [
        "LAN/WAN",
        "Endpoint deployment",
        "Patching",
        "Troubleshooting"
      ],
      "relatedProjects": [],
      "categories": [
        {
          "title": "Endpoint Deployment and Management",
          "bullets": [
            {
              "text": "Configured and distributed more than 1,000 devices across more than ten government offices, including offices supporting hospitals."
            },
            {
              "text": "Supported desktops, operating systems, and applications after deployment."
            }
          ]
        },
        {
          "title": "Telecommunications and WAN Management",
          "bullets": [
            {
              "text": "Installed LAN and WAN connectivity for more than 1,000 government users."
            }
          ]
        },
        {
          "title": "Systems Administration and Maintenance",
          "bullets": [
            {
              "text": "Maintained at least 98% availability for administrative and health applications and databases through preventive maintenance, patching, and troubleshooting."
            }
          ]
        }
      ]
    },
    {
      "id": "is-operations-analyst",
      "title": "IS Operations Analyst",
      "employer": "Steward Bank (now TN Cybertech Bank)",
      "start": "2018-01",
      "end": "2021-02",
      "specialization": "Core banking operations, incident support, and data protection",
      "summary": "Provided Tier 2 application support across 11 banking sites and supported recovery and close-of-business processing.",
      "tags": [
        "ManageEngine Helpdesk",
        "Core banking",
        "Data replication",
        "Incident support"
      ],
      "relatedProjects": [
        "recovery"
      ],
      "categories": [
        {
          "title": "Banking Application Support",
          "bullets": [
            {
              "text": "Resolved more than 150 Tier 2 tickets per month in ManageEngine Helpdesk while maintaining 95% service-level agreement compliance across 11 sites."
            },
            {
              "text": "Investigated transaction failures, access permissions, and application issues and supported users of business-critical banking systems."
            }
          ]
        },
        {
          "title": "Disaster Recovery and Business Continuity",
          "bullets": [
            {
              "text": "Performed daily core banking backups, replicated data to the disaster recovery site, and participated in restore testing across two data centers.",
              "project": "recovery"
            }
          ]
        },
        {
          "title": "Operations Automation",
          "bullets": [
            {
              "text": "Supported end-of-day bank operations and automated recurring reports and reconciliations to reduce manual work during close-of-business processing."
            }
          ]
        }
      ]
    },
    {
      "id": "network-engineer",
      "title": "Network Engineer",
      "employer": "Steward Bank (now TN Cybertech Bank)",
      "start": "2021-03",
      "end": "2024-08",
      "specialization": "Enterprise networking, infrastructure delivery, and automation",
      "summary": "Led network modernization and branch deployments, supported data center resilience, and automated network device backups.",
      "tags": [
        "Cisco Nexus",
        "MPLS",
        "OSPF",
        "BGP",
        "VXLAN",
        "SolarWinds NPM/SAM",
        "Sophos",
        "Python",
        "Paramiko",
        "SFTP"
      ],
      "relatedProjects": [
        "modernization",
        "branches",
        "recovery",
        "endpoint",
        "relocation",
        "wireless",
        "monitoring",
        "backups",
        "fmc",
        "vendors",
        "remote",
        "voice"
      ],
      "categories": [
        {
          "title": "Enterprise Routing, Switching, and WAN",
          "bullets": [
            {
              "text": "Led a 13-location modernization covering ten branches, head office, and two data centers. Coordinated procurement, router and switch replacements, after-hours cutovers, and closure of related audit findings.",
              "project": "modernization"
            },
            {
              "text": "Connected branches to core banking over hub-and-spoke MPLS using multi-area OSPF, static routing, and IPsec. Maintained BGP connectivity to the national payment switch.",
              "project": "vendors"
            },
            {
              "text": "Configured VLANs, trunking, ACLs, and NAT, managed addresses through IPAM, and worked with application teams to investigate connectivity issues.",
              "project": "voice"
            },
            {
              "text": "Switched traffic to backup links during carrier outages, coordinated primary-service restoration, and used utilization data to inform circuit capacity changes."
            },
            {
              "text": "Delivered five new branch networks and four relocations. Coordinated WAN installations and contractors, configured local networks, tested connectivity and access to banking services, and handed sites over to operations.",
              "project": "branches"
            },
            {
              "text": "Performed quarterly branch maintenance, upgraded access switches, and supported network changes for the core banking platform."
            }
          ]
        },
        {
          "title": "Data Center Infrastructure and Recovery",
          "bullets": [
            {
              "text": "Helped design and build the recovery data center, including cabling, core-device configuration, and direct fiber integration with the production facility.",
              "project": "recovery"
            },
            {
              "text": "Supported server migration to the recovery site and established network connectivity for IBM and Oracle infrastructure with implementation partners.",
              "project": "recovery"
            },
            {
              "text": "Racked and interconnected out-of-band management switches at both data centers, enabled authorized remote administration, and worked with vendors on VXLAN implementation and failover testing."
            },
            {
              "text": "Participated in preventive maintenance on two Cisco Nexus 9000 core switches, backing up configurations before checking fans, redundant power supplies, and optics and restarting the switches."
            },
            {
              "text": "Completed a documented inspection of both data centers covering cooling, backup power, physical access, surveillance, fire suppression, and housekeeping. Recorded an equipment exception and tracked corrective procurement."
            }
          ]
        },
        {
          "title": "Firewalls, VPN, and Remote Access",
          "bullets": [
            {
              "text": "Administered two Cisco Firepower firewalls through a virtual FMC, maintained routing, Fastpath, and ACLs, and repaired and upgraded FMC to restore centralized management.",
              "project": "fmc"
            },
            {
              "text": "Updated Sophos firewall firmware and maintained web filtering policies."
            },
            {
              "text": "Configured site-to-site IPsec tunnels for external partners and investigated connectivity issues with application teams and vendors.",
              "project": "vendors"
            },
            {
              "text": "Helped roll out OpenVPN with two-factor authentication. As one of three project engineers, supported testing, rollback planning, and initial deployment to engineering and security staff. Assisted users with obtaining and importing client configuration files.",
              "project": "remote"
            }
          ]
        },
        {
          "title": "Wireless Networking",
          "bullets": [
            {
              "text": "Led migration from Cisco wireless to Sophos APs and integrated the replacement equipment with Sophos Central.",
              "project": "wireless"
            },
            {
              "text": "Restored radio service after an AP upgrade by tracing the problem to PoE negotiation and enabling LLDP on the connected switches.",
              "project": "wireless"
            }
          ]
        },
        {
          "title": "Monitoring and Observability",
          "bullets": [
            {
              "text": "Reimplemented SolarWinds on Windows Server 2016. Onboarded monitored devices, configured alerting, and used NPM and SAM for network and server visibility.",
              "project": "monitoring"
            },
            {
              "text": "Investigated underperforming circuits and WAN connectivity using SolarWinds data, escalated issues to carriers, and produced daily and weekly infrastructure reports.",
              "project": "monitoring"
            }
          ]
        },
        {
          "title": "Infrastructure Automation",
          "bullets": [
            {
              "text": "Automated configuration backups for 26 routers and more than 50 switches with Python, Paramiko, SSH, and SFTP. Used retries and error logging to flag failures.",
              "project": "backups"
            },
            {
              "text": "Maintained weekly backup coverage for core device and firewall configurations and kept offline copies for recovery.",
              "project": "backups"
            }
          ]
        },
        {
          "title": "Endpoint Deployment and Systems Support",
          "bullets": [
            {
              "text": "Proposed replacing rented endpoints with bank-owned hardware. Assessed requirements, defined hardware specifications, prepared the CAPEX request, coordinated approvals, and submitted it to procurement.",
              "project": "endpoint"
            },
            {
              "text": "Provisioned and deployed more than 500 desktops and 200+ laptops with intern support. Unboxed and imaged devices, installed software, swapped workstations, joined devices to the domain, migrated profiles and documents, and verified sign-in, VPN, email, and banking application access.",
              "project": "endpoint"
            },
            {
              "text": "Included Windows 11, selected Linux Mint systems, and a MacBook for executive use. Configured endpoint software including ESET, Sophos Endpoint, Cisco AnyConnect, and Outlook, and coordinated asset tracking.",
              "project": "endpoint"
            },
            {
              "text": "Supported Windows 10/11 and Ubuntu on servers and user devices, including installation, package and application updates, account maintenance, troubleshooting, and handover to custodians."
            }
          ]
        },
        {
          "title": "Relocation, Vendor Coordination, and Delivery",
          "bullets": [
            {
              "text": "Helped relocate the head-office data center by surveying the new site and coordinating with carriers and contractors.",
              "project": "relocation"
            },
            {
              "text": "Coordinated vendor site surveys, contractor access, carrier installations, equipment requirements, and implementation schedules."
            },
            {
              "text": "Tracked WAN installs, application access requests, server restoration work, and VPN provisioning through the infrastructure delivery tracker."
            }
          ]
        }
      ]
    },
    {
      "id": "infrastructure-services-engineer",
      "title": "Infrastructure and Services Engineer",
      "employer": "Steward Bank (now TN Cybertech Bank)",
      "start": "2024-09",
      "end": "2025-08",
      "specialization": "Enterprise systems, identity, and network security",
      "summary": "Administered production and recovery systems, supported an Active Directory migration, and rolled out wired network authentication.",
      "tags": [
        "Windows Server",
        "Active Directory",
        "Microsoft 365",
        "VMware vSphere",
        "Hyper-V",
        "802.1X",
        "NPS",
        "RADIUS",
        "Veeam"
      ],
      "relatedProjects": [
        "directory",
        "access",
        "recovery",
        "branches",
        "firewalls"
      ],
      "categories": [
        {
          "title": "Systems Administration and Virtualization",
          "bullets": [
            {
              "text": "Administered Windows Server, DNS, VMware vSphere, and Hyper-V in production and disaster recovery environments, including installation, patching, and troubleshooting."
            }
          ]
        },
        {
          "title": "Active Directory and Microsoft 365",
          "bullets": [
            {
              "text": "Supported an Active Directory migration covering replacement domain controllers, Flexible Single Master Operations (FSMO) roles, user accounts, organizational units, Group Policy, and integration of DNS and authentication services.",
              "project": "directory"
            },
            {
              "text": "Administered Active Directory and Microsoft 365 accounts through onboarding and offboarding, including access provisioning, MFA setup, and access revocation."
            }
          ]
        },
        {
          "title": "Network Security and Access Control",
          "bullets": [
            {
              "text": "Implemented wired IEEE 802.1X across 11 locations using Cisco switching, Microsoft NPS, RADIUS, Active Directory, and Group Policy. Troubleshot authentication across endpoint, switch, and server.",
              "project": "access"
            },
            {
              "text": "Hardened network devices and firewalls and used segmentation to limit SWIFT connectivity to authorized paths, closing audit-identified security gaps.",
              "project": "firewalls"
            }
          ]
        },
        {
          "title": "Data Center Controls and Audit",
          "bullets": [
            {
              "text": "Assessed cooling, backup power, fire protection, and physical access controls at both data centers. Documented gaps as audit evidence and tracked corrective actions.",
              "project": "recovery"
            }
          ]
        },
        {
          "title": "Infrastructure Planning and Procurement",
          "bullets": [
            {
              "text": "Advised IT leadership on carrier upgrades, redundancy testing, VMware licensing, storage expansion, and Veeam backup readiness."
            },
            {
              "text": "Prepared the business case and standalone ATM connectivity CAPEX request, outlining LAN requirements for transaction processing."
            }
          ]
        },
        {
          "title": "Endpoint Support",
          "bullets": [
            {
              "text": "Prepared desktops and laptops for deployment through imaging, patching, and antivirus configuration. The larger equipment ownership rollout is listed under Network Engineer."
            }
          ]
        }
      ]
    },
    {
      "id": "acting-infrastructure-networks-manager",
      "title": "Acting Infrastructure and Networks Manager",
      "employer": "Steward Bank (now TN Cybertech Bank)",
      "start": null,
      "end": null,
      "specialization": "Concurrent technical leadership and vendor coordination",
      "summary": "Led three engineers during a three-month transition while retaining hands-on infrastructure responsibilities.",
      "tags": [
        "Team supervision",
        "Vendor management",
        "Service reporting",
        "Procurement coordination"
      ],
      "relatedProjects": [
        "branches",
        "modernization"
      ],
      "categories": [
        {
          "title": "Technical Leadership",
          "bullets": [
            {
              "text": "Supervised three engineers, prioritized incidents and project assignments, and reported infrastructure service performance to IT leadership."
            },
            {
              "text": "Supported branch rollout coordination and tracked operational dependencies alongside the engineering team.",
              "project": "branches"
            }
          ]
        },
        {
          "title": "Vendor and Service Management",
          "bullets": [
            {
              "text": "Coordinated vendors, tracked service and licensing renewals, followed up on payments, and monitored procurement dependencies and outstanding partner work."
            },
            {
              "text": "Briefed stakeholders on infrastructure priorities, vendor checks, testing progress, and work ready for sign-off."
            }
          ]
        }
      ],
      "parentRole": "infrastructure-services-engineer",
      "dateLabel": "Three months during Sep 2024 – Aug 2025"
    }
  ]
};
