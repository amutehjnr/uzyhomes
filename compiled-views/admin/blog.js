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
    ; __append("<!DOCTYPE html>\r\n<html lang=\"en\">\r\n<head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <title>")
    ; __append(escapeFn( title ))
    ; __append(" — UZYHOMES Admin</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- Custom Admin CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/admin.css\">\r\n    \r\n    <style>\r\n        .blog-table {\r\n            background: white;\r\n            border-radius: 8px;\r\n            overflow: hidden;\r\n            box-shadow: 0 2px 10px rgba(0,0,0,0.05);\r\n        }\r\n        \r\n        .blog-table th {\r\n            background: #f8f9fa;\r\n            font-weight: 600;\r\n            font-size: 0.85rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 0.5px;\r\n            color: #2D2D2D;\r\n            border-bottom: 2px solid #E8E4DD;\r\n            padding: 1rem;\r\n        }\r\n        \r\n        .blog-table td {\r\n            padding: 1rem;\r\n            vertical-align: middle;\r\n            border-bottom: 1px solid #E8E4DD;\r\n            color: #777777;\r\n        }\r\n        \r\n        .blog-table tr:hover {\r\n            background: #FAF9F7;\r\n        }\r\n        \r\n        .post-thumb {\r\n            width: 60px;\r\n            height: 60px;\r\n            object-fit: cover;\r\n            border-radius: 4px;\r\n        }\r\n        \r\n        .post-info {\r\n            display: flex;\r\n            flex-direction: column;\r\n        }\r\n        \r\n        .post-title a {\r\n            color: #2D2D2D;\r\n            text-decoration: none;\r\n            font-weight: 500;\r\n        }\r\n        \r\n        .post-title a:hover {\r\n            color: #A68A6F;\r\n        }\r\n        \r\n        .post-slug {\r\n            font-size: 0.8rem;\r\n            color: #999;\r\n        }\r\n        \r\n        .badge-success {\r\n            background: #d4edda;\r\n            color: #155724;\r\n            padding: 0.3rem 0.8rem;\r\n            border-radius: 20px;\r\n            font-size: 0.75rem;\r\n            font-weight: 500;\r\n        }\r\n        \r\n        .badge-secondary {\r\n            background: #e9ecef;\r\n            color: #6c757d;\r\n            padding: 0.3rem 0.8rem;\r\n            border-radius: 20px;\r\n            font-size: 0.75rem;\r\n            font-weight: 500;\r\n        }\r\n        \r\n        .featured-star {\r\n            cursor: pointer;\r\n            font-size: 1.2rem;\r\n            color: #ffc107;\r\n        }\r\n        \r\n        .action-buttons {\r\n            display: flex;\r\n            gap: 0.5rem;\r\n        }\r\n        \r\n        .btn-ghost {\r\n            background: transparent;\r\n            border: 1px solid #E8E4DD;\r\n            color: #777;\r\n            padding: 0.25rem 0.5rem;\r\n            border-radius: 4px;\r\n            transition: all 0.3s ease;\r\n        }\r\n        \r\n        .btn-ghost:hover {\r\n            background: #2D2D2D;\r\n            color: white;\r\n            border-color: #2D2D2D;\r\n        }\r\n        \r\n        .bulk-actions {\r\n            background: white;\r\n            padding: 1rem;\r\n            border-radius: 8px;\r\n            margin-bottom: 1rem;\r\n            display: none;\r\n            align-items: center;\r\n            gap: 1rem;\r\n            border: 1px solid #A68A6F;\r\n        }\r\n        \r\n        .bulk-actions.show {\r\n            display: flex;\r\n        }\r\n        \r\n        .stat-card {\r\n            background: white;\r\n            border-radius: 8px;\r\n            padding: 1.5rem;\r\n            box-shadow: 0 2px 10px rgba(0,0,0,0.05);\r\n            border: 1px solid #E8E4DD;\r\n        }\r\n        \r\n        .stat-number {\r\n            font-size: 2rem;\r\n            font-weight: 600;\r\n            color: #A68A6F;\r\n        }\r\n        \r\n        .stat-label {\r\n            color: #777;\r\n            font-size: 0.9rem;\r\n            text-transform: uppercase;\r\n            letter-spacing: 0.5px;\r\n        }\r\n        \r\n        .filter-section {\r\n            background: white;\r\n            padding: 1.5rem;\r\n            border-radius: 8px;\r\n            margin-bottom: 2rem;\r\n            box-shadow: 0 2px 10px rgba(0,0,0,0.05);\r\n        }\r\n        \r\n        .pagination {\r\n            display: flex;\r\n            justify-content: center;\r\n            gap: 0.5rem;\r\n            margin-top: 2rem;\r\n        }\r\n        \r\n        .page-btn {\r\n            width: 40px;\r\n            height: 40px;\r\n            display: flex;\r\n            align-items: center;\r\n            justify-content: center;\r\n            border: 1px solid #E8E4DD;\r\n            background: white;\r\n            color: #777;\r\n            transition: all 0.3s ease;\r\n        }\r\n        \r\n        .page-btn:hover {\r\n            background: #2D2D2D;\r\n            color: white;\r\n            border-color: #2D2D2D;\r\n        }\r\n        \r\n        .page-btn.active {\r\n            background: #A68A6F;\r\n            color: white;\r\n            border-color: #A68A6F;\r\n        }\r\n    </style>\r\n</head>\r\n<body class=\"admin-panel\" data-page=\"blog\">\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n    \r\n    <div class=\"admin-wrapper\">\r\n        ")
    ; __append( include('partials/sidebar') )
    ; __append("\r\n        \r\n        <main class=\"admin-main\">\r\n            <div class=\"admin-container\">\r\n                <!-- Page Header -->\r\n                <div class=\"page-header mb-4\">\r\n                    <div class=\"d-flex justify-content-between align-items-center\">\r\n                        <div>\r\n                            <h1 class=\"page-title\">Blog Posts</h1>\r\n                            <nav aria-label=\"breadcrumb\">\r\n                                <ol class=\"breadcrumb\">\r\n                                    <li class=\"breadcrumb-item\"><a href=\"/admin/dashboard\">Dashboard</a></li>\r\n                                    <li class=\"breadcrumb-item active\">Blog</li>\r\n                                </ol>\r\n                            </nav>\r\n                        </div>\r\n                        <a href=\"/admin/blog/new\" class=\"btn btn-primary\">\r\n                            <i class=\"fas fa-plus me-2\"></i>New Post\r\n                        </a>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Flash Messages -->\r\n                ")
    ;  if (messages && messages.success) { 
    ; __append("\r\n                    <div class=\"alert alert-success alert-dismissible fade show\">\r\n                        <i class=\"fas fa-check-circle me-2\"></i>")
    ; __append(escapeFn( messages.success ))
    ; __append("\r\n                        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\"></button>\r\n                    </div>\r\n                ")
    ;  } 
    ; __append("\r\n                ")
    ;  if (messages && messages.error) { 
    ; __append("\r\n                    <div class=\"alert alert-danger alert-dismissible fade show\">\r\n                        <i class=\"fas fa-exclamation-circle me-2\"></i>")
    ; __append(escapeFn( messages.error ))
    ; __append("\r\n                        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\"></button>\r\n                    </div>\r\n                ")
    ;  } 
    ; __append("\r\n                \r\n                <!-- Stats Cards -->\r\n                <div class=\"row g-4 mb-4\">\r\n                    <div class=\"col-md-3\">\r\n                        <div class=\"stat-card\">\r\n                            <div class=\"stat-number\">")
    ; __append(escapeFn( stats?.total || 0 ))
    ; __append("</div>\r\n                            <div class=\"stat-label\">Total Posts</div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-md-3\">\r\n                        <div class=\"stat-card\">\r\n                            <div class=\"stat-number\">")
    ; __append(escapeFn( stats?.published || 0 ))
    ; __append("</div>\r\n                            <div class=\"stat-label\">Published</div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-md-3\">\r\n                        <div class=\"stat-card\">\r\n                            <div class=\"stat-number\">")
    ; __append(escapeFn( stats?.draft || 0 ))
    ; __append("</div>\r\n                            <div class=\"stat-label\">Drafts</div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-md-3\">\r\n                        <div class=\"stat-card\">\r\n                            <div class=\"stat-number\">")
    ; __append(escapeFn( stats?.featured || 0 ))
    ; __append("</div>\r\n                            <div class=\"stat-label\">Featured</div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Filter Section -->\r\n                <div class=\"filter-section\">\r\n                    <div class=\"row g-3\">\r\n                        <div class=\"col-md-4\">\r\n                            <input type=\"text\" class=\"form-control\" id=\"blogSearch\" data-search=\"blog\" placeholder=\"Search posts...\" value=\"")
    ; __append(escapeFn( filters?.search || '' ))
    ; __append("\">\r\n                        </div>\r\n                        <div class=\"col-md-3\">\r\n                            <select class=\"form-select\" id=\"blogStatus\" data-filter=\"blog\">\r\n                                <option value=\"all\">All Status</option>\r\n                                <option value=\"published\" ")
    ; __append(escapeFn( filters?.status === 'published' ? 'selected' : '' ))
    ; __append(">Published</option>\r\n                                <option value=\"draft\" ")
    ; __append(escapeFn( filters?.status === 'draft' ? 'selected' : '' ))
    ; __append(">Draft</option>\r\n                            </select>\r\n                        </div>\r\n                        <div class=\"col-md-3\">\r\n                            <select class=\"form-select\" id=\"blogCategory\" data-filter=\"blog\">\r\n                                <option value=\"all\">All Categories</option>\r\n                                <option value=\"interior-design\" ")
    ; __append(escapeFn( filters?.category === 'interior-design' ? 'selected' : '' ))
    ; __append(">Interior Design</option>\r\n                                <option value=\"quiet-luxury\" ")
    ; __append(escapeFn( filters?.category === 'quiet-luxury' ? 'selected' : '' ))
    ; __append(">Quiet Luxury</option>\r\n                                <option value=\"home-styling\" ")
    ; __append(escapeFn( filters?.category === 'home-styling' ? 'selected' : '' ))
    ; __append(">Home Styling</option>\r\n                                <option value=\"behind-the-scenes\" ")
    ; __append(escapeFn( filters?.category === 'behind-the-scenes' ? 'selected' : '' ))
    ; __append(">Behind the Scenes</option>\r\n                                <option value=\"client-stories\" ")
    ; __append(escapeFn( filters?.category === 'client-stories' ? 'selected' : '' ))
    ; __append(">Client Stories</option>\r\n                            </select>\r\n                        </div>\r\n                        <div class=\"col-md-2\">\r\n                            <button class=\"btn btn-outline-secondary w-100\" onclick=\"Blog.filter()\">\r\n                                <i class=\"fas fa-search me-2\"></i>Filter\r\n                            </button>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Bulk Actions -->\r\n                <div class=\"bulk-actions\" id=\"bulkActions\">\r\n                    <span class=\"fw-bold\"><span id=\"selectedCount\">0</span> selected:</span>\r\n                    <button class=\"btn btn-sm btn-success\" onclick=\"Blog.bulkPublish()\">\r\n                        <i class=\"fas fa-check-circle me-1\"></i>Publish\r\n                    </button>\r\n                    <button class=\"btn btn-sm btn-warning\" onclick=\"Blog.bulkUnpublish()\">\r\n                        <i class=\"fas fa-eye-slash me-1\"></i>Unpublish\r\n                    </button>\r\n                    <button class=\"btn btn-sm btn-danger\" onclick=\"Blog.bulkDelete()\">\r\n                        <i class=\"fas fa-trash me-1\"></i>Delete\r\n                    </button>\r\n                    <button class=\"btn btn-sm btn-outline-secondary ms-auto\" onclick=\"Blog.clearSelection()\">\r\n                        <i class=\"fas fa-times\"></i>\r\n                    </button>\r\n                </div>\r\n                \r\n                <!-- Blog Table -->\r\n                <div class=\"blog-table\">\r\n                    <table class=\"table mb-0\">\r\n                        <thead>\r\n                            <tr>\r\n                                <th width=\"40\">\r\n                                    <input type=\"checkbox\" id=\"selectAll\" onchange=\"Blog.selectAll()\">\r\n                                </th>\r\n                                <th>Image</th>\r\n                                <th>Title</th>\r\n                                <th>Author</th>\r\n                                <th>Category</th>\r\n                                <th>Date</th>\r\n                                <th>Status</th>\r\n                                <th>Featured</th>\r\n                                <th>Views</th>\r\n                                <th>Actions</th>\r\n                            </tr>\r\n                        </thead>\r\n                        <tbody id=\"blogTableBody\">\r\n                            ")
    ;  if (posts && posts.length > 0) { 
    ; __append("\r\n                                ")
    ;  posts.forEach(p => { 
    ; __append("\r\n                                    <tr>\r\n                                        <td>\r\n                                            <input type=\"checkbox\" class=\"post-checkbox\" value=\"")
    ; __append(escapeFn( p._id ))
    ; __append("\" onchange=\"Blog.updateBulkActions()\">\r\n                                        </td>\r\n                                        <td>\r\n                                            <img src=\"")
    ; __append(escapeFn( p.featured_image || '/images/placeholder.jpg' ))
    ; __append("\" class=\"post-thumb\" alt=\"")
    ; __append(escapeFn( p.title ))
    ; __append("\">\r\n                                        </td>\r\n                                        <td>\r\n                                            <div class=\"post-info\">\r\n                                                <div class=\"post-title\">\r\n                                                    <a href=\"/admin/blog/")
    ; __append(escapeFn( p._id ))
    ; __append("/edit\">")
    ; __append(escapeFn( p.title ))
    ; __append("</a>\r\n                                                </div>\r\n                                                <div class=\"post-slug\">/")
    ; __append(escapeFn( p.slug ))
    ; __append("</div>\r\n                                            </div>\r\n                                        </td>\r\n                                        <td>")
    ; __append(escapeFn( p.author_name || 'Admin' ))
    ; __append("</td>\r\n                                        <td>")
    ; __append(escapeFn( p.category || '—' ))
    ; __append("</td>\r\n                                        <td>")
    ; __append(escapeFn( new Date(p.publishedAt).toLocaleDateString() ))
    ; __append("</td>\r\n                                        <td>\r\n                                            <span class=\"badge ")
    ; __append(escapeFn( p.isPublished ? 'badge-success' : 'badge-secondary' ))
    ; __append("\">\r\n                                                ")
    ; __append(escapeFn( p.isPublished ? 'Published' : 'Draft' ))
    ; __append("\r\n                                            </span>\r\n                                        </td>\r\n                                        <td>\r\n                                            <span class=\"featured-star\" onclick=\"Blog.toggleFeatured('")
    ; __append(escapeFn( p._id ))
    ; __append("')\">\r\n                                                ")
    ; __append(escapeFn( p.isFeatured ? '★' : '☆' ))
    ; __append("\r\n                                            </span>\r\n                                        </td>\r\n                                        <td>")
    ; __append(escapeFn( p.views || 0 ))
    ; __append("</td>\r\n                                        <td>\r\n                                            <div class=\"action-buttons\">\r\n                                                <a href=\"/blog/")
    ; __append(escapeFn( p.slug ))
    ; __append("\" class=\"btn btn-sm btn-ghost\" target=\"_blank\" title=\"View\">\r\n                                                    <i class=\"fas fa-eye\"></i>\r\n                                                </a>\r\n                                                <a href=\"/admin/blog/")
    ; __append(escapeFn( p._id ))
    ; __append("/edit\" class=\"btn btn-sm btn-ghost\" title=\"Edit\">\r\n                                                    <i class=\"fas fa-edit\"></i>\r\n                                                </a>\r\n                                                <button class=\"btn btn-sm btn-ghost text-danger\" \r\n                                                        onclick=\"Blog.confirmDelete('")
    ; __append(escapeFn( p._id ))
    ; __append("', '")
    ; __append(escapeFn( p.title.replace(/'/g, "\\'") ))
    ; __append("')\" \r\n                                                        title=\"Delete\">\r\n                                                    <i class=\"fas fa-trash\"></i>\r\n                                                </button>\r\n                                            </div>\r\n                                        </td>\r\n                                    </tr>\r\n                                ")
    ;  }) 
    ; __append("\r\n                            ")
    ;  } else { 
    ; __append("\r\n                                <tr>\r\n                                    <td colspan=\"10\" class=\"text-center py-5\">\r\n                                        <div class=\"empty-state\">\r\n                                            <div class=\"empty-icon\">📝</div>\r\n                                            <div class=\"empty-title\">No blog posts found</div>\r\n                                            <p class=\"empty-text\">Get started by writing your first blog post.</p>\r\n                                            <a href=\"/admin/blog/new\" class=\"btn btn-primary mt-3\">\r\n                                                <i class=\"fas fa-plus me-2\"></i>Create First Post\r\n                                            </a>\r\n                                        </div>\r\n                                    </td>\r\n                                </tr>\r\n                            ")
    ;  } 
    ; __append("\r\n                        </tbody>\r\n                    </table>\r\n                </div>\r\n                \r\n                <!-- Pagination -->\r\n                ")
    ;  if (pagination && pagination.totalPages > 1) { 
    ; __append("\r\n                    <div class=\"pagination\">\r\n                        ")
    ;  for (let i = 1; i <= pagination.totalPages; i++) { 
    ; __append("\r\n                            <a href=\"/admin/blog?page=")
    ; __append(escapeFn( i ))
    ; __append(escapeFn( filters?.status !== 'all' ? '&status=' + filters.status : '' ))
    ; __append(escapeFn( filters?.category !== 'all' ? '&category=' + filters.category : '' ))
    ; __append("\" \r\n                               class=\"page-btn ")
    ; __append(escapeFn( i === pagination.page ? 'active' : '' ))
    ; __append("\">\r\n                                ")
    ; __append(escapeFn( i ))
    ; __append("\r\n                            </a>\r\n                        ")
    ;  } 
    ; __append("\r\n                    </div>\r\n                ")
    ;  } 
    ; __append("\r\n            </div>\r\n        </main>\r\n    </div>\r\n    \r\n    <!-- Delete Confirmation Modal -->\r\n    <div class=\"modal-overlay\" id=\"deleteModal\">\r\n        <div class=\"modal-container\" style=\"max-width: 400px;\">\r\n            <div class=\"modal-header\">\r\n                <h5 class=\"modal-title\" id=\"deleteModalTitle\">Delete Blog Post</h5>\r\n                <button class=\"modal-close\" onclick=\"Modal.close('deleteModal')\">\r\n                    <i class=\"fas fa-times\"></i>\r\n                </button>\r\n            </div>\r\n            <div class=\"modal-body\">\r\n                <p>Are you sure you want to delete <strong id=\"deleteTargetName\"></strong>? This action cannot be undone.</p>\r\n            </div>\r\n            <div class=\"modal-footer\">\r\n                <button class=\"btn btn-outline-secondary\" onclick=\"Modal.close('deleteModal')\">Cancel</button>\r\n                <button class=\"btn btn-danger\" onclick=\"confirmDeleteAction()\">Delete</button>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    \r\n    <!-- Scripts -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script src=\"/js/admin.js\"></script>\r\n</body>\r\n</html>")
  return __output;

};
