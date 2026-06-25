<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="AcademiaFlow B2B CRM - Smart B2B Partnership CRM for Educational Institutes and Tech Bootcamps with Integrated AI Insights and Automated Sales Workflows.">
  <title>AcademiaFlow | AI-Powered B2B CRM System</title>
  <!-- Chart.js CDN for interactive visual sales pipeline analytics -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <!-- External stylesheet -->
  <link rel="stylesheet" href="style.css">
</head>
<body>
  
  <div class="app-wrapper">
    
    <!-- Sidebar Navigation -->
    <aside class="sidebar">
      <div>
        <div class="brand">
          <div class="brand-icon">
            <!-- Graduation cap logo icon -->
            <svg viewBox="0 0 24 24">
              <path d="M12 3L1 9L12 15L21 9.8L21 17H23V9L12 3Z"/>
              <path d="M5 12.5V17C5 18.5 8.1 20 12 20C15.9 20 19 18.5 19 17V12.5L12 16.5L5 12.5Z" />
            </svg>
          </div>
          <span class="brand-name">AcademiaFlow</span>
        </div>
        
        <nav>
          <ul class="menu-list">
            <li class="menu-item">
              <button class="menu-btn active" id="btn-nav-dashboard" data-tab="dashboard">
                <!-- Dashboard Grid Icon -->
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="9" rx="1" />
                  <rect x="14" y="3" width="7" height="5" rx="1" />
                  <rect x="14" y="12" width="7" height="9" rx="1" />
                  <rect x="3" y="16" width="7" height="5" rx="1" />
                </svg>
                Dashboard
              </button>
            </li>
            <li class="menu-item">
              <button class="menu-btn" id="btn-nav-leads" data-tab="leads">
                <!-- University list Icon -->
                <svg viewBox="0 0 24 24">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                  <path d="M2 17L12 22L22 17" />
                  <path d="M2 12L12 17L22 12" />
                </svg>
                Institution Leads
              </button>
            </li>
          </ul>
        </nav>
      </div>
      <div class="sidebar-footer">
        <button class="menu-btn" id="btn-open-logs-sidebar">
          <!-- Activity logs Icon -->
          <svg viewBox="0 0 24 24">
            <path d="M12 8V12L15 15" />
            <circle cx="12" cy="12" r="9" />
          </svg>
          CRM Activity Logs
        </button>
        
        <button class="system-control-btn" id="btn-reset-db" title="Clear all local edits and reload default seed leads">
          <!-- Reset Database Icon -->
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
          </svg>
          Reset Database
        </button>
        <div class="user-badge">
          <div class="user-avatar">SJ</div>
          <div class="user-info">
            <div class="user-name">Sarah Jenkins</div>
            <div class="user-role">Sales Owner</div>
          </div>
        </div>
      </div>
    </aside>
    <!-- Main Content Panel Area -->
    <main class="main-content">
      
      <!-- Top Utility Header -->
      <header class="main-header">
        <div class="header-title-area">
          <h1 id="main-title">Sales Dashboard</h1>
          <p id="main-subtitle">AI-assisted partnership pipeline analytics overview.</p>
        </div>
        
        <div class="header-actions">
          <div class="search-box">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21L16.65 16.65" />
            </svg>
            <input type="text" class="search-input" id="global-search" placeholder="Search institutions, contacts...">
          </div>
          
          <button class="notification-bell-btn" id="btn-notifications-drawer" title="Toggle Notifications Center">
            <svg viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
        </div>
      </header>
      <!-- Dynamic Tab Contents -->
      <div class="tab-content">
        
        <!-- 1. DASHBOARD VIEW -->
        <section class="tab-panel active" id="panel-dashboard">
          
          <!-- Summary Metrics Cards Grid -->
          <div class="stats-grid">
            
            <div class="glass-card stat-card blue">
              <div class="stat-header">
                <span class="stat-title">Total Contacted</span>
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </div>
              </div>
              <div class="stat-body">
                <span class="stat-value" id="stat-total-contacted">0</span>
                <div class="stat-footer">Institutions Registered</div>
              </div>
            </div>
            
            <div class="glass-card stat-card purple">
              <div class="stat-header">
                <span class="stat-title">Active Leads</span>
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
              </div>
              <div class="stat-body">
                <span class="stat-value" id="stat-active-leads">0</span>
                <div class="stat-footer">In Negotiating & Proposal</div>
              </div>
            </div>
            
            <div class="glass-card stat-card yellow">
              <div class="stat-header">
                <span class="stat-title">Meetings Scheduled</span>
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                </div>
              </div>
              <div class="stat-body">
                <span class="stat-value" id="stat-meetings-scheduled">0</span>
                <div class="stat-footer">Presentations & Discovery</div>
              </div>
            </div>
            <div class="glass-card stat-card green">
              <div class="stat-header">
                <span class="stat-title">Partnerships Closed</span>
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
              </div>
              <div class="stat-body">
                <span class="stat-value" id="stat-closed-won">0</span>
                <div class="stat-footer">MOU Signed Agreements</div>
              </div>
            </div>
            <div class="glass-card stat-card orange">
              <div class="stat-header">
                <span class="stat-title">Pipeline Value</span>
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
              </div>
              <div class="stat-body">
                <span class="stat-value" id="stat-pipeline-value">$0</span>
                <div class="stat-footer">Weighted Contract Value</div>
              </div>
            </div>
            
          </div>
          
          <!-- Visual Analytics Layout -->
          <div class="charts-grid">
            <div class="glass-card">
              <div class="chart-card-header">
                <h3 class="chart-card-title">Sales Pipeline Stage Funnel</h3>
                <span style="font-size: 11px; color: var(--text-muted);">Institutional Conversion Stages</span>
              </div>
              <div class="chart-container">
                <canvas id="pipelineChart"></canvas>
              </div>
            </div>
            
            <div class="glass-card">
              <div class="chart-card-header">
                <h3 class="chart-card-title">Program Interest Distribution</h3>
                <span style="font-size: 11px; color: var(--text-muted);">Curriculum Mapping Demand</span>
              </div>
              <div class="chart-container">
                <canvas id="interestChart"></canvas>
              </div>
            </div>
          </div>
          
          <!-- Recent Activity Log Container -->
          <div class="glass-card" style="margin-top: 10px;">
            <div class="chart-card-header">
              <h3 class="chart-card-title">Recent CRM System Activities</h3>
              <button class="btn-secondary" id="btn-clear-activity-logs" style="padding: 6px 12px; font-size: 11px;">Clear Log Archive</button>
            </div>
            <div class="logs-list" id="dashboard-activity-list" style="max-height: 250px; overflow-y: auto;">
              <!-- Javascript injects log lines -->
            </div>
          </div>
          
        </section>
        
        <!-- 2. LEADS DIRECTORY VIEW -->
        <section class="tab-panel" id="panel-leads">
          
          <!-- Filter Controls & Action bar -->
          <div class="glass-card filter-bar">
            
            <div class="filter-group">
              <div class="form-group">
                <label class="form-label" for="filter-status">Stage</label>
                <select class="filter-select" id="filter-status">
                  <option value="all">All Stages</option>
                  <option value="new">New Lead</option>
                  <option value="contacted">Contacted</option>
                  <option value="scheduled">Meeting Scheduled</option>
                  <option value="proposal">Proposal Sent</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="closed_won">Closed (Won)</option>
                  <option value="closed_lost">Closed (Lost)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="filter-owner">Sales Owner</label>
                <select class="filter-select" id="filter-owner">
                  <option value="all">All Owners</option>
                  <option value="Sarah Jenkins">Sarah Jenkins</option>
                  <option value="Alex Rivera">Alex Rivera</option>
                  <option value="Devon Cole">Devon Cole</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="filter-priority">Priority</label>
                <select class="filter-select" id="filter-priority">
                  <option value="all">All Priorities</option>
                  <option value="high">High (>80)</option>
                  <option value="medium">Medium (50-80)</option>
                  <option value="low">Low (<50)</option>
                  <option value="null">Unanalyzed (AI)</option>
                </select>
              </div>
            </div>
            
            <button class="btn-primary" id="btn-add-lead-modal">
              <svg viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add College Lead
            </button>
            
          </div>
          
          <!-- Leads Data Table Grid -->
          <div class="glass-card" style="padding: 0;">
            <div class="table-container">
              <table class="crm-table" id="leads-table">
                <thead>
                  <tr>
                    <th>University / Location</th>
                    <th>Contact Person</th>
                    <th>Students</th>
                    <th>Interest</th>
                    <th>AI Priority</th>
                    <th>Lead Stage</th>
                    <th>Owner</th>
                  </tr>
                </thead>
                <tbody id="leads-table-body">
                  <!-- Javascript updates table rows -->
                </tbody>
              </table>
            </div>
            
            <!-- Table Empty State -->
            <div class="ai-empty-state" id="table-empty-state" style="display: none; padding: 60px;">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12" y2="16.01" />
              </svg>
              <div>No college leads match the active search/filters.</div>
            </div>
          </div>
          
        </section>
        
      </div>
    </main>
  </div>
  <!-- LEAD DETAILS SLIDING DRAWER PANEL -->
  <div class="drawer-overlay" id="lead-drawer-overlay"></div>
  <div class="drawer" id="lead-drawer">
    
    <div class="drawer-header">
      <div class="drawer-header-info">
        <h2 id="drawer-lead-name">GLA University</h2>
        <p id="drawer-lead-location">Mathura, UP • Tier-2 University</p>
      </div>
      <button class="drawer-close-btn" id="btn-close-drawer" title="Close details">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
    
    <div class="drawer-body">
      
      <!-- Lead Stage Stepper -->
      <div class="stepper" id="drawer-status-stepper">
        <div class="stepper-progress" id="drawer-stepper-progress"></div>
        <div class="stepper-step" data-status="new" title="New Lead">
          1
          <span class="stepper-step-label">New</span>
        </div>
        <div class="stepper-step" data-status="contacted" title="Contacted">
          2
          <span class="stepper-step-label">Contacted</span>
        </div>
        <div class="stepper-step" data-status="scheduled" title="Meeting Scheduled">
          3
          <span class="stepper-step-label">Meeting</span>
        </div>
        <div class="stepper-step" data-status="proposal" title="Proposal Sent">
          4
          <span class="stepper-step-label">Proposal</span>
        </div>
        <div class="stepper-step" data-status="negotiation" title="Negotiation">
          5
          <span class="stepper-step-label">Negotiate</span>
        </div>
        <!-- Success Node -->
        <div class="stepper-step" data-status="closed_won" title="Closed Partnership (Won)">
          ✓
          <span class="stepper-step-label">Won</span>
        </div>
        <!-- Lost Node -->
        <div class="stepper-step" data-status="closed_lost" title="Closed Partnership (Lost)">
          ✗
          <span class="stepper-step-label">Lost</span>
        </div>
      </div>
      
      <!-- Quick Info Specs Grid -->
      <div class="specs-block">
        <div class="spec-item">
          <span class="spec-label">Contact Person</span>
          <span class="spec-value" id="drawer-spec-contact">Dr. Ashish Sharma</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Email / Phone</span>
          <span class="spec-value" id="drawer-spec-phone">ashish@gla.ac.in / +91 98765</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Student strength</span>
          <span class="spec-value" id="drawer-spec-strength">6,500 students</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Lead Source</span>
          <span class="spec-value" id="drawer-spec-source">LinkedIn Outreach</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Academic Interest</span>
          <span class="spec-value" id="drawer-spec-interest">AI & ML Bootcamp</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Sales Owner</span>
          <span class="spec-value" id="drawer-spec-owner">Sarah Jenkins</span>
        </div>
      </div>
      
      <!-- AI Intelligence Box -->
      <div class="glass-card ai-panel">
        
        <div class="ai-panel-header">
          <div class="ai-title">
            <svg viewBox="0 0 24 24">
              <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 2a8 8 0 0 1 8 8a8 8 0 0 1-8 8a8 8 0 0 1-8-8a8 8 0 0 1 8-8m-2 4h4v2h-4V8m-1 3h6v5H9v-5m1 1v3h4v-3h-4z"/>
            </svg>
            AI Lead Intelligence
          </div>
          <button class="btn-ai-run" id="btn-run-ai-analysis">
            <svg viewBox="0 0 24 24">
              <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1m3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z"/>
            </svg>
            Analyze Lead
          </button>
        </div>
        <!-- Simulated AI Analysis Loader -->
        <div class="ai-loader" id="ai-analysis-loader" style="display: none;">
          <div class="ai-loader-spinner"></div>
          <div class="ai-loader-text">AI is mapping curriculum and evaluating lead priority...</div>
        </div>
        <!-- Empty AI State -->
        <div class="ai-empty-state" id="ai-analysis-empty" style="display: none;">
          <svg viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <div>AI Analysis not executed. Click 'Analyze Lead' to compute metrics.</div>
        </div>
        <!-- AI Metrics Output Container -->
        <div id="ai-analysis-output">
          <div class="ai-details-grid">
            <div class="ai-score-column">
              <div class="ai-score-ring-wrap">
                <svg class="ai-score-svg">
                  <!-- Circular Gradient definition -->
                  <defs>
                    <linearGradient id="ai-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#6366f1" />
                      <stop offset="100%" stop-color="#a855f7" />
                    </linearGradient>
                  </defs>
                  <circle class="ai-score-bg-circle" cx="40" cy="40" r="36" />
                  <circle class="ai-score-fill-circle" id="ai-score-circle" cx="40" cy="40" r="36" />
                </svg>
                <div class="ai-score-text" id="ai-score-percentage">--%</div>
              </div>
              <span class="ai-score-label" id="ai-score-badge-text">Priority Score</span>
            </div>
            
            <div class="ai-nba-container">
              <div class="ai-nba-title">Next Best Action</div>
              <div class="ai-nba-content" id="ai-nba-text">No action generated.</div>
            </div>
          </div>
          
          <ul class="ai-suggestions-list" id="ai-suggestions-list">
            <!-- suggestions inject -->
          </ul>
          
          <!-- Copy Outreach block -->
          <div class="ai-pitch-container">
            <div class="ai-pitch-header">
              <span class="ai-pitch-title">Personalized Pitch Draft</span>
              <button class="btn-copy-pitch" id="btn-copy-email-pitch">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy Draft
              </button>
            </div>
            <textarea class="ai-pitch-textarea" id="ai-pitch-draft" readonly></textarea>
          </div>
        </div>
        
      </div>
      
      <!-- Follow-up tasks lists -->
      <div class="task-section">
        <div class="section-title">
          <svg viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          Active Tasks & Reminders
        </div>
        
        <ul class="task-list" id="drawer-task-list">
          <!-- tasks injected -->
        </ul>
        
        <!-- Quick Add task form -->
        <form class="add-task-form" id="form-quick-add-task">
          <input type="text" class="add-task-input" id="quick-task-title" placeholder="Add follow-up task..." required>
          <button type="submit" class="btn-add-task">Add</button>
        </form>
      </div>
      
      <!-- Internal Notes -->
      <div class="notes-container">
        <div class="section-title">
          <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          Internal Sales Notes
        </div>
        <textarea class="notes-textarea" id="drawer-notes-input" placeholder="Type partnership feedback, budget remarks, or legal timeline details here... (auto-saves on focus out)"></textarea>
      </div>
      
      <!-- Audit timeline logs -->
      <div class="notes-container" style="border-top: 1px solid var(--border-light); padding-top: 20px;">
        <div class="section-title">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Lead Activity Trail
        </div>
        <div class="timeline" id="drawer-timeline-list">
          <!-- logs injected -->
        </div>
      </div>
      
    </div>
  </div>
  <!-- 3. ADD NEW LEAD MODAL DIALOG -->
  <div class="modal-overlay" id="modal-overlay-add-lead">
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">Register College Lead</h3>
        <button class="modal-close-btn" id="btn-close-modal-add-lead">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      
      <form id="form-add-lead">
        <div class="modal-body">
          <div class="form-grid">
            
            <div class="form-group full-width">
              <label class="form-label" for="add-name">University / College Name</label>
              <input type="text" class="form-input" id="add-name" placeholder="e.g. GLA University" required>
            </div>
            
            <div class="form-group">
              <label class="form-label" for="add-location">Location</label>
              <input type="text" class="form-input" id="add-location" placeholder="e.g. Mathura, UP" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-type">Institution Type</label>
              <select class="form-input" id="add-type">
                <option value="Tier-1 University">Tier-1 University</option>
                <option value="Tier-2 University">Tier-2 University</option>
                <option value="State University">State University</option>
                <option value="Private Technical Institute">Private Technical Institute</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-contact">Contact Person</label>
              <input type="text" class="form-input" id="add-contact" placeholder="e.g. Dr. Ashish Sharma (Dean)" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-email">Email Address</label>
              <input type="email" class="form-input" id="add-email" placeholder="dean@gla.ac.in" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-phone">Phone number</label>
              <input type="text" class="form-input" id="add-phone" placeholder="+91 98765 43210" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-strength">Student Strength</label>
              <input type="number" class="form-input" id="add-strength" placeholder="6500" min="100" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-interest">Program Interest</label>
              <select class="form-input" id="add-interest">
                <option value="AI & Machine Learning Bootcamp">AI & Machine Learning Bootcamp</option>
                <option value="Industry Capstone Initiative">Industry Capstone Initiative</option>
                <option value="Cloud Architecture Workshop">Cloud Architecture Workshop</option>
                <option value="Full-Stack Development Program">Full-Stack Development Program</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="add-source">Lead Source</label>
              <select class="form-input" id="add-source">
                <option value="LinkedIn Outreach">LinkedIn Outreach</option>
                <option value="Website Form">Website Form</option>
                <option value="Conference">Conference</option>
                <option value="Referral">Referral</option>
                <option value="Direct Email">Direct Email</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label class="form-label" for="add-notes">Introductory Notes / Partnership Context</label>
              <input type="text" class="form-input" id="add-notes" placeholder="e.g. Discussed core placement goals, ran basic workshop before...">
            </div>
            
          </div>
        </div>
        
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="btn-cancel-add-lead">Cancel</button>
          <button type="submit" class="btn-primary">Register Lead</button>
        </div>
      </form>
    </div>
  </div>
  <!-- 4. SYSTEM LOGGER DRAWER PANEL -->
  <div class="drawer-overlay" id="logs-drawer-overlay"></div>
  <div class="drawer logs-drawer" id="logs-drawer">
    <div class="drawer-header">
      <div class="drawer-header-info">
        <h2>CRM System Activity Audit Logs</h2>
        <p>A full chronological history of assignments, state transitions, and AI calculations.</p>
      </div>
      <button class="drawer-close-btn" id="btn-close-logs" title="Close Logs">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
    <div class="drawer-body" style="padding: 20px;">
      <div class="logs-list" id="crm-system-logs-list">
        <!-- Log lines dynamically injected here -->
      </div>
    </div>
  </div>
  <!-- FLOATING TOAST NOTIFICATION STACK -->
  <div class="toast-container" id="toast-container"></div>
  <!-- Local embedded Database, AI model, Automation workflows, and DOM Orchestrator scripts -->
  <script src="db.js"></script>
  <script src="ai.js"></script>
  <script src="automation.js"></script>
  <script src="app.js"></script>
  
</body>
</html>
