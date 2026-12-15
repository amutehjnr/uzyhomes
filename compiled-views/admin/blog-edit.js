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
    ; __append(" — UZYHOMES Admin</title>\r\n    \r\n    <!-- Bootstrap 5 -->\r\n    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Font Awesome -->\r\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css\">\r\n    \r\n    <!-- Quill Editor for rich text -->\r\n    <link href=\"https://cdn.quilljs.com/1.3.6/quill.snow.css\" rel=\"stylesheet\">\r\n    \r\n    <!-- Custom Admin CSS -->\r\n    <link rel=\"stylesheet\" href=\"/css/admin.css\">\r\n    \r\n    <style>\r\n        .post-editor {\r\n            background: white;\r\n            border-radius: 8px;\r\n            padding: 2rem;\r\n            box-shadow: 0 2px 10px rgba(0,0,0,0.05);\r\n            margin-bottom: 1.5rem;\r\n            border: 1px solid #E8E4DD;\r\n        }\r\n        \r\n        .form-label {\r\n            font-weight: 500;\r\n            color: #2D2D2D;\r\n            margin-bottom: 0.5rem;\r\n        }\r\n        \r\n        .required::after {\r\n            content: '*';\r\n            color: #dc3545;\r\n            margin-left: 4px;\r\n        }\r\n        \r\n        #editor {\r\n            height: 400px;\r\n            margin-bottom: 1rem;\r\n        }\r\n        \r\n        .image-preview {\r\n            width: 200px;\r\n            height: 150px;\r\n            object-fit: cover;\r\n            border-radius: 4px;\r\n            border: 1px solid #E8E4DD;\r\n            margin-top: 1rem;\r\n            display: block;\r\n        }\r\n        \r\n        .slug-preview {\r\n            background: #f8f9fa;\r\n            padding: 0.75rem 1rem;\r\n            border-radius: 4px;\r\n            font-size: 0.9rem;\r\n            color: #777;\r\n            border: 1px solid #E8E4DD;\r\n        }\r\n        \r\n        .meta-field {\r\n            background: #f8f9fa;\r\n            padding: 1.5rem;\r\n            border-radius: 4px;\r\n            margin-bottom: 1rem;\r\n            border: 1px solid #E8E4DD;\r\n        }\r\n        \r\n        .char-count {\r\n            font-size: 0.8rem;\r\n            color: #777;\r\n            text-align: right;\r\n            margin-top: 0.25rem;\r\n        }\r\n        \r\n        .char-count.warning {\r\n            color: #ffc107;\r\n        }\r\n        \r\n        .char-count.danger {\r\n            color: #dc3545;\r\n        }\r\n        \r\n        .form-switch {\r\n            padding-left: 2.5rem;\r\n        }\r\n        \r\n        .form-switch .form-check-input {\r\n            width: 2.5rem;\r\n            margin-left: -2.5rem;\r\n        }\r\n        \r\n        .btn-primary {\r\n            background: #2D2D2D;\r\n            border-color: #2D2D2D;\r\n        }\r\n        \r\n        .btn-primary:hover {\r\n            background: #1a1a1a;\r\n            border-color: #1a1a1a;\r\n        }\r\n        \r\n        .btn-outline-secondary {\r\n            border-color: #E8E4DD;\r\n            color: #777;\r\n        }\r\n        \r\n        .btn-outline-secondary:hover {\r\n            background: #2D2D2D;\r\n            border-color: #2D2D2D;\r\n            color: white;\r\n        }\r\n        \r\n        .breadcrumb {\r\n            background: transparent;\r\n            padding: 0;\r\n            margin: 0;\r\n        }\r\n        \r\n        .breadcrumb-item a {\r\n            color: #A68A6F;\r\n            text-decoration: none;\r\n        }\r\n        \r\n        .breadcrumb-item.active {\r\n            color: #777;\r\n        }\r\n        \r\n        hr {\r\n            border-color: #E8E4DD;\r\n            margin: 1.5rem 0;\r\n        }\r\n    </style>\r\n</head>\r\n<body class=\"admin-panel\" data-page=\"blog-edit\">\r\n    ")
    ; __append( include('partials/header') )
    ; __append("\r\n    \r\n    <div class=\"admin-wrapper\">\r\n        ")
    ; __append( include('partials/sidebar') )
    ; __append("\r\n        \r\n        <main class=\"admin-main\">\r\n            <div class=\"admin-container\">\r\n                <!-- Page Header -->\r\n                <div class=\"page-header mb-4\">\r\n                    <div class=\"d-flex justify-content-between align-items-center\">\r\n                        <div>\r\n                            <h1 class=\"page-title\">")
    ; __append(escapeFn( post ? 'Edit Post' : 'Create New Post' ))
    ; __append("</h1>\r\n                            <nav aria-label=\"breadcrumb\">\r\n                                <ol class=\"breadcrumb\">\r\n                                    <li class=\"breadcrumb-item\"><a href=\"/admin/dashboard\">Dashboard</a></li>\r\n                                    <li class=\"breadcrumb-item\"><a href=\"/admin/blog\">Blog</a></li>\r\n                                    <li class=\"breadcrumb-item active\">")
    ; __append(escapeFn( post ? 'Edit' : 'Create' ))
    ; __append("</li>\r\n                                </ol>\r\n                            </nav>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                \r\n                <!-- Flash Messages -->\r\n                ")
    ;  if (messages && messages.error) { 
    ; __append("\r\n                    <div class=\"alert alert-danger alert-dismissible fade show\">\r\n                        <i class=\"fas fa-exclamation-circle me-2\"></i>")
    ; __append(escapeFn( messages.error ))
    ; __append("\r\n                        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\"></button>\r\n                    </div>\r\n                ")
    ;  } 
    ; __append("\r\n                \r\n                <form method=\"POST\" action=\"")
    ; __append(escapeFn( post ? '/admin/blog/' + post._id : '/admin/blog' ))
    ; __append("\" enctype=\"multipart/form-data\" id=\"blogForm\">\r\n                    ")
    ;  if (post) { 
    ; __append("\r\n                        <input type=\"hidden\" name=\"_method\" value=\"PUT\">\r\n                    ")
    ;  } 
    ; __append("\r\n                    \r\n                    <div class=\"row\">\r\n                        <div class=\"col-md-8\">\r\n                            <!-- Main Content -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">Post Content</h5>\r\n                                \r\n                                <!-- Title -->\r\n                                <div class=\"mb-4\">\r\n                                    <label class=\"form-label required\">Title</label>\r\n                                    <input type=\"text\" \r\n                                           name=\"title\" \r\n                                           class=\"form-control\" \r\n                                           value=\"")
    ; __append(escapeFn( post ? post.title : '' ))
    ; __append("\" \r\n                                           required\r\n                                           onkeyup=\"generateSlug(this.value)\"\r\n                                           id=\"title\"\r\n                                           maxlength=\"100\">\r\n                                    <div class=\"char-count\" id=\"titleCount\">0/100</div>\r\n                                </div>\r\n                                \r\n                                <!-- Slug -->\r\n                                <div class=\"mb-4\">\r\n                                    <label class=\"form-label\">Slug</label>\r\n                                    <div class=\"slug-preview\" id=\"slugPreview\">\r\n                                        /blog/")
    ; __append(escapeFn( post ? post.slug : '' ))
    ; __append("\r\n                                    </div>\r\n                                    <small class=\"text-muted\">Auto-generated from title</small>\r\n                                </div>\r\n                                \r\n                                <!-- Excerpt -->\r\n                                <div class=\"mb-4\">\r\n                                    <label class=\"form-label required\">Excerpt</label>\r\n                                    <textarea name=\"excerpt\" \r\n                                              class=\"form-control\" \r\n                                              rows=\"3\"\r\n                                              required\r\n                                              onkeyup=\"updateExcerptCount()\"\r\n                                              id=\"excerpt\"\r\n                                              maxlength=\"200\">")
    ; __append(escapeFn( post ? post.excerpt : '' ))
    ; __append("</textarea>\r\n                                    <div class=\"char-count\" id=\"excerptCount\">0/200</div>\r\n                                    <small class=\"text-muted\">Brief summary of your post (max 200 characters)</small>\r\n                                </div>\r\n                                \r\n                                <!-- Content -->\r\n                                <div class=\"mb-4\">\r\n                                    <label class=\"form-label required\">Content</label>\r\n                                    <input type=\"hidden\" name=\"content\" id=\"content\">\r\n                                    <div id=\"editor\">")
    ; __append(escapeFn( post ? post.content : '' ))
    ; __append("</div>\r\n                                </div>\r\n                            </div>\r\n                            \r\n                            <!-- SEO Meta -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">SEO Settings</h5>\r\n                                \r\n                                <div class=\"meta-field\">\r\n                                    <div class=\"mb-3\">\r\n                                        <label class=\"form-label\">Meta Title</label>\r\n                                        <input type=\"text\" name=\"meta_title\" class=\"form-control\" \r\n                                               value=\"")
    ; __append(escapeFn( post ? post.meta_title || '' : '' ))
    ; __append("\"\r\n                                               placeholder=\"Leave blank to use post title\">\r\n                                        <small class=\"text-muted\">Recommended: 50-60 characters</small>\r\n                                    </div>\r\n                                    \r\n                                    <div class=\"mb-3\">\r\n                                        <label class=\"form-label\">Meta Description</label>\r\n                                        <textarea name=\"meta_description\" class=\"form-control\" rows=\"3\">")
    ; __append(escapeFn( post ? post.meta_description || '' : '' ))
    ; __append("</textarea>\r\n                                        <small class=\"text-muted\">Recommended: 150-160 characters. Appears in search results.</small>\r\n                                    </div>\r\n                                    \r\n                                    <div>\r\n                                        <label class=\"form-label\">Meta Keywords</label>\r\n                                        <input type=\"text\" name=\"meta_keywords\" class=\"form-control\" \r\n                                               value=\"")
    ; __append(escapeFn( post ? (post.meta_keywords || []).join(', ') : '' ))
    ; __append("\"\r\n                                               placeholder=\"Comma separated keywords\">\r\n                                        <small class=\"text-muted\">Example: interior design, quiet luxury, home decor, minimalism</small>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        \r\n                        <div class=\"col-md-4\">\r\n                            <!-- Publish Settings -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">Publish Settings</h5>\r\n                                \r\n                                <div class=\"mb-3\">\r\n                                    <div class=\"form-check form-switch\">\r\n                                        <input class=\"form-check-input\" type=\"checkbox\" name=\"isPublished\" id=\"isPublished\" \r\n                                               ")
    ; __append(escapeFn( (post && post.isPublished) ? 'checked' : '' ))
    ; __append(">\r\n                                        <label class=\"form-check-label\" for=\"isPublished\">Published</label>\r\n                                    </div>\r\n                                    <small class=\"text-muted d-block mt-1\">Draft posts are not visible to the public</small>\r\n                                </div>\r\n                                \r\n                                <div class=\"mb-3\">\r\n                                    <div class=\"form-check form-switch\">\r\n                                        <input class=\"form-check-input\" type=\"checkbox\" name=\"isFeatured\" id=\"isFeatured\" \r\n                                               ")
    ; __append(escapeFn( (post && post.isFeatured) ? 'checked' : '' ))
    ; __append(">\r\n                                        <label class=\"form-check-label\" for=\"isFeatured\">Featured Post</label>\r\n                                    </div>\r\n                                    <small class=\"text-muted d-block mt-1\">Featured posts appear prominently on the blog</small>\r\n                                </div>\r\n                                \r\n                                ")
    ;  if (post) { 
    ; __append("\r\n                                    <hr>\r\n                                    <div class=\"mb-2\">\r\n                                        <small class=\"text-muted\">Created: ")
    ; __append(escapeFn( new Date(post.createdAt).toLocaleString() ))
    ; __append("</small>\r\n                                    </div>\r\n                                    <div class=\"mb-2\">\r\n                                        <small class=\"text-muted\">Views: ")
    ; __append(escapeFn( post.views || 0 ))
    ; __append("</small>\r\n                                    </div>\r\n                                    <div>\r\n                                        <small class=\"text-muted\">Read Time: ")
    ; __append(escapeFn( post.readTime || 0 ))
    ; __append(" min</small>\r\n                                    </div>\r\n                                ")
    ;  } 
    ; __append("\r\n                            </div>\r\n                            \r\n                            <!-- Category -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">Category</h5>\r\n                                <select name=\"category\" class=\"form-select\" required>\r\n                                    <option value=\"\">Select Category</option>\r\n                                    <option value=\"Interior Design\" ")
    ; __append(escapeFn( (post && post.category === 'Interior Design') ? 'selected' : '' ))
    ; __append(">Interior Design</option>\r\n                                    <option value=\"Quiet Luxury\" ")
    ; __append(escapeFn( (post && post.category === 'Quiet Luxury') ? 'selected' : '' ))
    ; __append(">Quiet Luxury</option>\r\n                                    <option value=\"Home Styling\" ")
    ; __append(escapeFn( (post && post.category === 'Home Styling') ? 'selected' : '' ))
    ; __append(">Home Styling</option>\r\n                                    <option value=\"Behind the Scenes\" ")
    ; __append(escapeFn( (post && post.category === 'Behind the Scenes') ? 'selected' : '' ))
    ; __append(">Behind the Scenes</option>\r\n                                    <option value=\"Client Stories\" ")
    ; __append(escapeFn( (post && post.category === 'Client Stories') ? 'selected' : '' ))
    ; __append(">Client Stories</option>\r\n                                </select>\r\n                            </div>\r\n                            \r\n                            <!-- Tags -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">Tags</h5>\r\n                                <input type=\"text\" name=\"tags\" class=\"form-control\" \r\n                                       value=\"")
    ; __append(escapeFn( post ? (post.tags || []).join(', ') : '' ))
    ; __append("\"\r\n                                       placeholder=\"Comma separated tags\">\r\n                                <small class=\"text-muted d-block mt-1\">Example: minimalism, lighting, textiles, natural materials</small>\r\n                            </div>\r\n                            \r\n                            <!-- Featured Image -->\r\n                            <div class=\"post-editor\">\r\n                                <h5 class=\"mb-4\">Featured Image</h5>\r\n                                <input type=\"file\" name=\"featured_image\" class=\"form-control\" accept=\"image/*\" id=\"imageInput\">\r\n                                <small class=\"text-muted d-block mt-1\">Recommended size: 1200x800px. Max 5MB.</small>\r\n                                \r\n                                ")
    ;  if (post && post.featured_image) { 
    ; __append("\r\n                                    <img src=\"")
    ; __append(escapeFn( post.featured_image ))
    ; __append("\" class=\"image-preview mt-3\" id=\"imagePreview\" style=\"display: block;\">\r\n                                    <div class=\"form-check mt-2\">\r\n                                        <input class=\"form-check-input\" type=\"checkbox\" name=\"remove_image\" id=\"removeImage\">\r\n                                        <label class=\"form-check-label text-danger\" for=\"removeImage\">Remove current image</label>\r\n                                    </div>\r\n                                ")
    ;  } else { 
    ; __append("\r\n                                    <img src=\"/images/placeholder.jpg\" class=\"image-preview mt-3\" id=\"imagePreview\" style=\"display: none;\">\r\n                                ")
    ;  } 
    ; __append("\r\n                            </div>\r\n                            \r\n                            <!-- Action Buttons -->\r\n                            <div class=\"post-editor\">\r\n                                <button type=\"submit\" class=\"btn btn-primary w-100 mb-2\">\r\n                                    <i class=\"fas fa-save me-2\"></i>")
    ; __append(escapeFn( post ? 'Update Post' : 'Publish Post' ))
    ; __append("\r\n                                </button>\r\n                                \r\n                                <a href=\"/admin/blog\" class=\"btn btn-outline-secondary w-100\">\r\n                                    <i class=\"fas fa-times me-2\"></i>Cancel\r\n                                </a>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </form>\r\n            </div>\r\n        </main>\r\n    </div>\r\n    \r\n    <!-- Scripts -->\r\n    <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js\"></script>\r\n    <script src=\"https://cdn.quilljs.com/1.3.6/quill.js\"></script>\r\n    \r\n    <script>\r\n        // Initialize Quill editor\r\n        const quill = new Quill('#editor', {\r\n            theme: 'snow',\r\n            modules: {\r\n                toolbar: [\r\n                    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],\r\n                    ['bold', 'italic', 'underline', 'strike'],\r\n                    ['blockquote', 'code-block'],\r\n                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],\r\n                    [{ 'indent': '-1'}, { 'indent': '+1' }],\r\n                    [{ 'align': [] }],\r\n                    ['link', 'image'],\r\n                    ['clean']\r\n                ]\r\n            },\r\n            placeholder: 'Write your blog post content here...'\r\n        });\r\n        \r\n        // Set initial content if editing\r\n        ")
    ;  if (post && post.content) { 
    ; __append("\r\n            const initialContent = `")
    ; __append( post.content.replace(/`/g, '\\`') )
    ; __append("`;\r\n            quill.root.innerHTML = initialContent;\r\n        ")
    ;  } 
    ; __append("\r\n        \r\n        // Update hidden input before submit\r\n        document.getElementById('blogForm').onsubmit = function() {\r\n            document.getElementById('content').value = quill.root.innerHTML;\r\n            \r\n            // Check if content is empty\r\n            if (quill.getText().trim().length === 0) {\r\n                alert('Please enter some content for your post.');\r\n                return false;\r\n            }\r\n            \r\n            return true;\r\n        };\r\n        \r\n        // Generate slug from title\r\n        function generateSlug(title) {\r\n            const slug = title\r\n                .toLowerCase()\r\n                .replace(/[^a-z0-9]+/g, '-')\r\n                .replace(/(^-|-$)/g, '');\r\n            \r\n            document.getElementById('slugPreview').innerHTML = '/blog/' + slug;\r\n            document.getElementById('titleCount').innerHTML = title.length + '/100';\r\n            \r\n            // Update warning class\r\n            const countEl = document.getElementById('titleCount');\r\n            if (title.length > 90) {\r\n                countEl.classList.add('warning');\r\n            } else {\r\n                countEl.classList.remove('warning');\r\n            }\r\n            \r\n            if (title.length > 100) {\r\n                countEl.classList.add('danger');\r\n            } else {\r\n                countEl.classList.remove('danger');\r\n            }\r\n        }\r\n        \r\n        // Update excerpt count\r\n        function updateExcerptCount() {\r\n            const excerpt = document.getElementById('excerpt').value;\r\n            document.getElementById('excerptCount').innerHTML = excerpt.length + '/200';\r\n            \r\n            const countEl = document.getElementById('excerptCount');\r\n            if (excerpt.length > 180) {\r\n                countEl.classList.add('warning');\r\n            } else {\r\n                countEl.classList.remove('warning');\r\n            }\r\n            \r\n            if (excerpt.length > 200) {\r\n                countEl.classList.add('danger');\r\n            } else {\r\n                countEl.classList.remove('danger');\r\n            }\r\n        }\r\n        \r\n        // Image preview\r\n        document.getElementById('imageInput').onchange = function(e) {\r\n            const file = e.target.files[0];\r\n            if (file) {\r\n                // Check file size (max 5MB)\r\n                if (file.size > 5 * 1024 * 1024) {\r\n                    alert('File size must be less than 5MB');\r\n                    this.value = '';\r\n                    return;\r\n                }\r\n                \r\n                // Check file type\r\n                if (!file.type.match('image.*')) {\r\n                    alert('Please select an image file');\r\n                    this.value = '';\r\n                    return;\r\n                }\r\n                \r\n                const reader = new FileReader();\r\n                reader.onload = function(e) {\r\n                    const preview = document.getElementById('imagePreview');\r\n                    preview.src = e.target.result;\r\n                    preview.style.display = 'block';\r\n                };\r\n                reader.readAsDataURL(file);\r\n            }\r\n        };\r\n        \r\n        // Initialize counts on page load\r\n        document.addEventListener('DOMContentLoaded', function() {\r\n            const title = document.getElementById('title');\r\n            if (title) {\r\n                generateSlug(title.value);\r\n            }\r\n            \r\n            const excerpt = document.getElementById('excerpt');\r\n            if (excerpt) {\r\n                updateExcerptCount();\r\n            }\r\n            \r\n            // Remove image checkbox functionality\r\n            const removeCheckbox = document.getElementById('removeImage');\r\n            if (removeCheckbox) {\r\n                removeCheckbox.addEventListener('change', function() {\r\n                    const imageInput = document.getElementById('imageInput');\r\n                    if (this.checked) {\r\n                        imageInput.disabled = true;\r\n                    } else {\r\n                        imageInput.disabled = false;\r\n                    }\r\n                });\r\n            }\r\n        });\r\n    </script>\r\n</body>\r\n</html>")
  return __output;

};
