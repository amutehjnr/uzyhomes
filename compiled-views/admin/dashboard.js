module.exports = function anonymous(locals, escapeFn, include, rethrow
) {
"use strict";
escapeFn = escapeFn || function (markup) {
    return markup == undefined
        ? ''
        : String(markup)
            .replace(_MATCH_HTML, encode_char);
};
var _ENCODE_HTML_RULES = {
      "&": "&amp;"
    , "<": "&lt;"
    , ">": "&gt;"
    , '"': "&#34;"
    , "'": "&#39;"
    }
  , _MATCH_HTML = /[&<>'"]/g;
function encode_char(c) {
  return _ENCODE_HTML_RULES[c] || c;
};
;
  var __output = "";
  function __append(s) { if (s !== undefined && s !== null) __output += s }
  var __locals = (locals || {}),
user = __locals.user,
  isLoggedIn = __locals.isLoggedIn,
  session = __locals.session,
  query = __locals.query,
  messages = __locals.messages,
  error = __locals.error,
  success = __locals.success,
  title = __locals.title,
  body = __locals.body,
  message = __locals.message,
  currentPage = __locals.currentPage,
  total = __locals.total,
  page = __locals.page,
  pages = __locals.pages,
  products = __locals.products,
  product = __locals.product,
  results = __locals.results,
  categories = __locals.categories,
  category = __locals.category,
  cart = __locals.cart,
  wishlist = __locals.wishlist,
  orders = __locals.orders,
  order = __locals.order,
  orderId = __locals.orderId,
  order_id = __locals.order_id,
  payment_status = __locals.payment_status,
  payments = __locals.payments,
  payment = __locals.payment,
  transactionId = __locals.transactionId,
  transactions = __locals.transactions,
  contacts = __locals.contacts,
  contact = __locals.contact,
  posts = __locals.posts,
  post = __locals.post,
  subscribers = __locals.subscribers,
  users = __locals.users,
  settings = __locals.settings,
  coupons = __locals.coupons,
  stats = __locals.stats,
  admin = __locals.admin,
  filename = __locals.filename,
  path = __locals.path,
  sheetsCount = __locals.sheetsCount,
  duvetCount = __locals.duvetCount,
  pillowsCount = __locals.pillowsCount,
  towelsCount = __locals.towelsCount,
  throwsCount = __locals.throwsCount,
  robesCount = __locals.robesCount,
  wallArtCount = __locals.wallArtCount,
  vasesCount = __locals.vasesCount,
  bowlsTraysCount = __locals.bowlsTraysCount,
  booksObjectsCount = __locals.booksObjectsCount,
  accessoriesCount = __locals.accessoriesCount,
  sofasCount = __locals.sofasCount,
  armchairsCount = __locals.armchairsCount,
  coffeeTablesCount = __locals.coffeeTablesCount,
  sideboardsCount = __locals.sideboardsCount,
  bookshelvesCount = __locals.bookshelvesCount,
  pagination = __locals.pagination,
  filters = __locals.filters,
  featuredPost = __locals.featuredPost,
  popularPosts = __locals.popularPosts,
  relatedPosts = __locals.relatedPosts,
  tags = __locals.tags,
  tag = __locals.tag;
    ; __append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>")
    ; __append(escapeFn( title ))
    ; __append(" — UZYHOMES Admin</title>\n    \n    <!-- Bootstrap 5 -->\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\n    \n    <!-- Font Awesome -->\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\n    \n    <!-- Chart.js -->\n    <script src=\"https://cdn.jsdelivr.net/npm/chart.js\"></script>\n    \n    <!-- Custom Admin CSS -->\n    <link rel=\"stylesheet\" href=\"/css/admin.css\">\n</head>\n<body class=\"admin-panel\" data-page=\"dashboard\">\n    ")
    ; __append( include('partials/header') )
    ; __append("\n    \n    <div class=\"admin-wrapper\">\n        ")
    ; __append( include('partials/sidebar') )
    ; __append("\n        \n        <main class=\"admin-main\">\n            <div class=\"admin-container\">\n                <!-- Page Header -->\n                <div class=\"page-header mb-4\">\n                    <h1 class=\"page-title\">Dashboard</h1>\n                    <div class=\"page-actions\">\n                        <span class=\"text-muted\">Last updated: ")
    ; __append(escapeFn( new Date().toLocaleString() ))
    ; __append("</span>\n                    </div>\n                </div>\n\n                <!-- Stats Cards Row 1 -->\n                <div class=\"row g-4 mb-4\">\n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-primary\">\n                                <i class=\"fas fa-shopping-cart\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Total Orders</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( stats.totalOrders.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    \n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-success\">\n                                <i class=\"fas fa-dollar-sign\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Total Revenue</div>\n                                <div class=\"stat-value\">₦")
    ; __append(escapeFn( stats.totalRevenue.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    \n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-info\">\n                                <i class=\"fas fa-users\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Total Users</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( stats.totalUsers.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    \n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-warning\">\n                                <i class=\"fas fa-box\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Total Products</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( stats.totalProducts.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Stats Cards Row 2 - Blog Stats -->\n                <div class=\"row g-4 mb-4\">\n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-primary\" style=\"background: rgba(166, 138, 111, 0.1); color: #A68A6F;\">\n                                <i class=\"fas fa-newspaper\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Published Posts</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( blogStats.published.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-secondary\" style=\"background: rgba(108, 117, 125, 0.1); color: #6c757d;\">\n                                <i class=\"fas fa-pen-fancy\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Draft Posts</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( blogStats.draft.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-success\" style=\"background: rgba(25, 135, 84, 0.1); color: #198754;\">\n                                <i class=\"fas fa-layer-group\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">Total Posts</div>\n                                <div class=\"stat-value\">")
    ; __append(escapeFn( blogStats.total.toLocaleString() ))
    ; __append("</div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"stat-card\">\n                            <div class=\"stat-icon bg-info\" style=\"background: rgba(13, 202, 240, 0.1); color: #0dcaf0;\">\n                                <i class=\"fas fa-eye\"></i>\n                            </div>\n                            <div class=\"stat-content\">\n                                <div class=\"stat-label\">View Blog</div>\n                                <div class=\"stat-value\">\n                                    <a href=\"/admin/blog\" style=\"color: #0dcaf0; text-decoration: none;\">Manage →</a>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Charts Row -->\n                <div class=\"row g-4 mb-4\">\n                    <div class=\"col-lg-8\">\n                        <div class=\"card\">\n                            <div class=\"card-header\">\n                                <h5 class=\"card-title mb-0\">Revenue Overview (Last 12 Months)</h5>\n                            </div>\n                            <div class=\"card-body\">\n                                <canvas id=\"revenueChart\" height=\"80\"></canvas>\n                            </div>\n                        </div>\n                    </div>\n                    \n                    <div class=\"col-lg-4\">\n                        <div class=\"card\">\n                            <div class=\"card-header\">\n                                <h5 class=\"card-title mb-0\">Orders by Status</h5>\n                            </div>\n                            <div class=\"card-body\">\n                                <canvas id=\"ordersChart\"></canvas>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Recent Orders & Top Products -->\n                <div class=\"row g-4 mb-4\">\n                    <div class=\"col-lg-7\">\n                        <div class=\"card\">\n                            <div class=\"card-header d-flex justify-content-between align-items-center\">\n                                <h5 class=\"card-title mb-0\">Recent Orders</h5>\n                                <a href=\"/admin/orders\" class=\"btn btn-sm btn-outline-primary\">View All</a>\n                            </div>\n                            <div class=\"card-body p-0\">\n                                <div class=\"table-responsive\">\n                                    <table class=\"table table-hover mb-0\">\n                                        <thead>\n                                            <tr>\n                                                <th>Order #</th>\n                                                <th>Customer</th>\n                                                <th>Total</th>\n                                                <th>Status</th>\n                                                <th>Date</th>\n                                            </tr>\n                                        </thead>\n                                        <tbody>\n                                            ")
    ;  if (recentOrders.length > 0) { 
    ; __append("\n                                                ")
    ;  recentOrders.forEach(order => { 
    ; __append("\n                                                    <tr>\n                                                        <td>\n                                                            <a href=\"/admin/orders?search=")
    ; __append(escapeFn( order.orderNumber ))
    ; __append("\" class=\"text-decoration-none\">\n                                                                ")
    ; __append(escapeFn( order.orderNumber ))
    ; __append("\n                                                            </a>\n                                                        </td>\n                                                        <td>")
    ; __append(escapeFn( order.customer?.firstName ))
    ; __append(" ")
    ; __append(escapeFn( order.customer?.lastName ))
    ; __append("</td>\n                                                        <td class=\"fw-bold\">₦")
    ; __append(escapeFn( Number(order.total).toLocaleString() ))
    ; __append("</td>\n                                                        <td>\n                                                            <span class=\"badge bg-")
    ; __append(escapeFn( 
                                                                order.orderStatus === 'delivered' ? 'success' :
                                                                order.orderStatus === 'shipped' ? 'info' :
                                                                order.orderStatus === 'processing' ? 'warning' :
                                                                order.orderStatus === 'cancelled' ? 'danger' :
                                                                'secondary'
                                                            ))
    ; __append("\">\n                                                                ")
    ; __append(escapeFn( order.orderStatus ))
    ; __append("\n                                                            </span>\n                                                        </td>\n                                                        <td>")
    ; __append(escapeFn( new Date(order.createdAt).toLocaleDateString() ))
    ; __append("</td>\n                                                    </tr>\n                                                ")
    ;  }) 
    ; __append("\n                                            ")
    ;  } else { 
    ; __append("\n                                                <tr>\n                                                    <td colspan=\"5\" class=\"text-center py-4 text-muted\">No orders yet</td>\n                                                </tr>\n                                            ")
    ;  } 
    ; __append("\n                                        </tbody>\n                                    </table>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                    \n                    <div class=\"col-lg-5\">\n                        <div class=\"card\">\n                            <div class=\"card-header\">\n                                <h5 class=\"card-title mb-0\">Top Selling Products</h5>\n                            </div>\n                            <div class=\"card-body\">\n                                ")
    ;  if (topProducts.length > 0) { 
    ; __append("\n                                    ")
    ;  topProducts.slice(0, 5).forEach((item, index) => { 
    ; __append("\n                                        <div class=\"d-flex align-items-center mb-3 pb-3 border-bottom\">\n                                            <div class=\"me-3 fw-bold text-muted\" style=\"min-width: 20px;\">\n                                                #")
    ; __append(escapeFn( index + 1 ))
    ; __append("\n                                            </div>\n                                            <div class=\"flex-grow-1\">\n                                                <div class=\"fw-bold\">")
    ; __append(escapeFn( item.product.name ))
    ; __append("</div>\n                                                <small class=\"text-muted\">\n                                                    ")
    ; __append(escapeFn( item.totalSold ))
    ; __append(" sold • ₦")
    ; __append(escapeFn( Number(item.revenue).toLocaleString() ))
    ; __append("\n                                                </small>\n                                            </div>\n                                        </div>\n                                    ")
    ;  }) 
    ; __append("\n                                ")
    ;  } else { 
    ; __append("\n                                    <p class=\"text-center text-muted py-4\">No sales data yet</p>\n                                ")
    ;  } 
    ; __append("\n                            </div>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Low Stock Alert -->\n                ")
    ;  if (lowStockProducts.length > 0) { 
    ; __append("\n                <div class=\"row g-4\">\n                    <div class=\"col-12\">\n                        <div class=\"card border-warning\">\n                            <div class=\"card-header bg-warning bg-opacity-10\">\n                                <h5 class=\"card-title mb-0 text-warning\">\n                                    <i class=\"fas fa-exclamation-triangle me-2\"></i>Low Stock Alert\n                                </h5>\n                            </div>\n                            <div class=\"card-body\">\n                                <div class=\"row g-3\">\n                                    ")
    ;  lowStockProducts.forEach(product => { 
    ; __append("\n                                        <div class=\"col-md-3\">\n                                            <div class=\"alert alert-warning mb-0\">\n                                                <div class=\"fw-bold\">")
    ; __append(escapeFn( product.name ))
    ; __append("</div>\n                                                <small>SKU: ")
    ; __append(escapeFn( product.sku ))
    ; __append("</small><br>\n                                                <small class=\"text-danger fw-bold\">Stock: ")
    ; __append(escapeFn( product.stock ))
    ; __append("</small>\n                                            </div>\n                                        </div>\n                                    ")
    ;  }) 
    ; __append("\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                ")
    ;  } 
    ; __append("\n            </div>\n        </main>\n    </div>\n\n    <!-- Bootstrap JS -->\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\n    \n    <!-- Custom Admin JS -->\n    <script src=\"/js/admin.js\"></script>\n    \n    <!-- Chart Initialization -->\n    <script>\n        // Revenue Chart\n        const revenueCtx = document.getElementById('revenueChart').getContext('2d');\n        const monthlyData = ")
    ; __append( JSON.stringify(monthlyRevenue) )
    ; __append(";\n        \n        const revenueLabels = monthlyData.map(d => {\n            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];\n            return months[d._id.month - 1] + ' ' + d._id.year;\n        });\n        \n        new Chart(revenueCtx, {\n            type: 'line',\n            data: {\n                labels: revenueLabels,\n                datasets: [{\n                    label: 'Revenue (₦)',\n                    data: monthlyData.map(d => d.revenue),\n                    borderColor: '#0d6efd',\n                    backgroundColor: 'rgba(13, 110, 253, 0.1)',\n                    tension: 0.4,\n                    fill: true\n                }]\n            },\n            options: {\n                responsive: true,\n                maintainAspectRatio: true,\n                plugins: {\n                    legend: {\n                        display: false\n                    }\n                },\n                scales: {\n                    y: {\n                        beginAtZero: true,\n                        ticks: {\n                            callback: function(value) {\n                                return '₦' + value.toLocaleString();\n                            }\n                        }\n                    }\n                }\n            }\n        });\n\n        // Orders Status Chart\n        const ordersCtx = document.getElementById('ordersChart').getContext('2d');\n        const statusData = ")
    ; __append( JSON.stringify(ordersByStatus) )
    ; __append(";\n        \n        new Chart(ordersCtx, {\n            type: 'doughnut',\n            data: {\n                labels: statusData.map(d => d._id),\n                datasets: [{\n                    data: statusData.map(d => d.count),\n                    backgroundColor: [\n                        '#28a745',\n                        '#17a2b8',\n                        '#ffc107',\n                        '#dc3545',\n                        '#6c757d'\n                    ]\n                }]\n            },\n            options: {\n                responsive: true,\n                maintainAspectRatio: true,\n                plugins: {\n                    legend: {\n                        position: 'bottom'\n                    }\n                }\n            }\n        });\n    </script>\n</body>\n</html>")
  return __output;

};
