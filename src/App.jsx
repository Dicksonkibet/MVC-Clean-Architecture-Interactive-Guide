import React, { useState } from 'react';
import { Play, Database, Cpu, Eye, ArrowRight, Code, RefreshCw, AlertCircle, CheckCircle, XCircle, Lightbulb, BookOpen, Zap } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [flowStep, setFlowStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', price: '', category: 'Electronics' });
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', inStock: true, discount: 10 },
    { id: 2, name: 'Desk Chair', price: 299.99, category: 'Furniture', inStock: true, discount: 0 },
    { id: 3, name: 'Monitor', price: 449.99, category: 'Electronics', inStock: false, discount: 15 }
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showingView, setShowingView] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [validationErrors, setValidationErrors] = useState({});

  const flowSteps = [
    { step: 'User Request', desc: 'User clicks "View Products"', layer: 'Browser', color: 'bg-blue-500', detail: 'HTTP GET request sent to /Products/Index' },
    { step: 'Routing', desc: 'ASP.NET Core routing matches route', layer: 'Framework', color: 'bg-indigo-500', detail: 'Routes to ProductsController.Index()' },
    { step: 'Controller', desc: 'ProductsController.Index()', layer: 'Presentation', color: 'bg-purple-500', detail: 'Controller prepares to fetch data' },
    { step: 'Application', desc: 'Send GetProductsQuery', layer: 'Application', color: 'bg-green-500', detail: 'MediatR sends query to handler' },
    { step: 'Query Handler', desc: 'GetProductsQueryHandler executes', layer: 'Application', color: 'bg-green-600', detail: 'Handler fetches from repository' },
    { step: 'Domain', desc: 'Product Entities retrieved', layer: 'Domain', color: 'bg-orange-500', detail: 'Pure business objects with rules' },
    { step: 'Return DTOs', desc: 'Map to ProductDto objects', layer: 'Application', color: 'bg-green-500', detail: 'Convert entities to DTOs' },
    { step: 'Controller Mapping', desc: 'AutoMapper: DTO → ViewModel', layer: 'Presentation', color: 'bg-purple-500', detail: 'Add view-specific properties' },
    { step: 'Render View', desc: 'Index.cshtml processes Model', layer: 'View', color: 'bg-pink-500', detail: 'Razor generates HTML' },
    { step: 'Response', desc: 'HTML sent to browser', layer: 'Browser', color: 'bg-blue-500', detail: 'User sees formatted page' }
  ];

  const createFlowSteps = [
    { step: 'Form Submit', desc: 'User submits form', layer: 'Browser', color: 'bg-blue-500', detail: 'POST request with form data' },
    { step: 'Model Binding', desc: 'ASP.NET binds to ViewModel', layer: 'Framework', color: 'bg-indigo-500', detail: 'CreateProductViewModel populated' },
    { step: 'Validation', desc: 'ModelState.IsValid check', layer: 'Presentation', color: 'bg-purple-500', detail: 'Data annotations validated' },
    { step: 'Map to Command', desc: 'ViewModel → CreateProductCommand', layer: 'Presentation', color: 'bg-purple-600', detail: 'Prepare for business layer' },
    { step: 'Command Handler', desc: 'CreateProductCommandHandler', layer: 'Application', color: 'bg-green-500', detail: 'Business validation happens' },
    { step: 'Domain Logic', desc: 'Create Product entity', layer: 'Domain', color: 'bg-orange-500', detail: 'Business rules enforced' },
    { step: 'Persist', desc: 'Save to database', layer: 'Infrastructure', color: 'bg-yellow-600', detail: 'Repository persists entity' },
    { step: 'Redirect', desc: 'RedirectToAction("Index")', layer: 'Presentation', color: 'bg-purple-500', detail: 'PRG pattern prevents resubmit' },
    { step: 'Success', desc: 'User sees updated list', layer: 'Browser', color: 'bg-blue-500', detail: 'New product appears in list' }
  ];

  const [currentFlowType, setCurrentFlowType] = useState('read');

  const startFlow = (flowType = 'read') => {
    setCurrentFlowType(flowType);
    setFlowStep(0);
    const steps = flowType === 'create' ? createFlowSteps : flowSteps;
    const interval = setInterval(() => {
      setFlowStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const resetFlow = () => {
    setFlowStep(0);
  };

  const handleViewProducts = () => {
    setShowingView('list');
    startFlow('read');
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setShowingView('details');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name || formData.name.trim().length === 0) {
      errors.name = 'Product name is required';
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Price must be greater than 0';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateProduct = () => {
    if (!validateForm()) {
      return;
    }

    const newProduct = {
      id: products.length + 1,
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      inStock: true,
      discount: 0
    };
    setProducts([...products, newProduct]);
    setFormData({ name: '', price: '', category: 'Electronics' });
    setValidationErrors({});
    setShowingView('list');
    startFlow('create');
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const currentSteps = currentFlowType === 'create' ? createFlowSteps : flowSteps;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            MVC Clean Architecture Interactive Guide
          </h1>
          <p className="text-slate-300 text-sm md:text-base">Complete demonstration of Views, ViewModels, and Controllers in ASP.NET Core</p>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap justify-center">
          {[
            { id: 'overview', label: 'Overview', icon: BookOpen },
            { id: 'flow', label: 'Data Flow', icon: Zap },
            { id: 'interactive', label: 'Live Demo', icon: Play },
            { id: 'patterns', label: 'Common Patterns', icon: Code },
            { id: 'mistakes', label: 'Do\'s & Don\'ts', icon: AlertCircle },
            { id: 'best-practices', label: 'Best Practices', icon: Lightbulb }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all text-sm md:text-base ${
                  activeTab === tab.id 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg scale-105' 
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-6 rounded-xl border border-blue-500">
              <h2 className="text-2xl font-bold mb-3">🎯 What is Clean Architecture MVC?</h2>
              <p className="text-slate-200 mb-4">
                Clean Architecture separates your application into layers, each with specific responsibilities. 
                Views sit in the Presentation layer and have ONE job: present data and collect input.
              </p>
              <div className="bg-black bg-opacity-30 p-4 rounded-lg">
                <code className="text-sm text-green-300">
                  Domain (Entities) → Application (Use Cases) → Presentation (Controllers/ViewModels/Views) → User
                </code>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800 p-6 rounded-xl border-2 border-orange-500 hover:scale-105 transition-transform">
                <Database className="w-12 h-12 mb-3 text-orange-400" />
                <h3 className="text-xl font-bold mb-2">Domain Layer</h3>
                <p className="text-slate-300 text-sm mb-3">Core business logic and entities</p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Product.cs - Entity class</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Business rules & validation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>No dependencies on other layers</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl border-2 border-green-500 hover:scale-105 transition-transform">
                <Cpu className="w-12 h-12 mb-3 text-green-400" />
                <h3 className="text-xl font-bold mb-2">Application Layer</h3>
                <p className="text-slate-300 text-sm mb-3">Use cases and business operations</p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>GetProductsQuery.cs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>CreateProductCommand.cs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>DTOs for data transfer</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl border-2 border-purple-500 hover:scale-105 transition-transform">
                <Code className="w-12 h-12 mb-3 text-purple-400" />
                <h3 className="text-xl font-bold mb-2">Controllers</h3>
                <p className="text-slate-300 text-sm mb-3">Orchestration and mapping</p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Receive HTTP requests</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Map DTOs ↔ ViewModels</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Return Views with data</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800 p-6 rounded-xl border-2 border-pink-500 hover:scale-105 transition-transform">
                <Eye className="w-12 h-12 mb-3 text-pink-400" />
                <h3 className="text-xl font-bold mb-2">Views</h3>
                <p className="text-slate-300 text-sm mb-3">UI presentation only</p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Display ViewModels as HTML</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>Collect user input via forms</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                    <span>NO business logic!</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-green-900 to-green-800 p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6" />
                  What Views DO
                </h3>
                <div className="space-y-3">
                  <div className="bg-green-950 bg-opacity-50 p-3 rounded-lg">
                    <div className="font-bold mb-1">✅ Display Data</div>
                    <p className="text-sm text-slate-300">Render ViewModels as formatted HTML</p>
                    <code className="text-xs text-green-300">@Model.Name → &lt;h1&gt;Laptop&lt;/h1&gt;</code>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-3 rounded-lg">
                    <div className="font-bold mb-1">✅ Collect Input</div>
                    <p className="text-sm text-slate-300">Forms that bind to ViewModels</p>
                    <code className="text-xs text-green-300">&lt;input asp-for="Name" /&gt;</code>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-3 rounded-lg">
                    <div className="font-bold mb-1">✅ User Interactions</div>
                    <p className="text-sm text-slate-300">Links, buttons, navigation</p>
                    <code className="text-xs text-green-300">&lt;a asp-action="Edit"&gt;Edit&lt;/a&gt;</code>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-900 to-red-800 p-6 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <XCircle className="w-6 h-6" />
                  What Views DON'T DO
                </h3>
                <div className="space-y-3">
                  <div className="bg-red-950 bg-opacity-50 p-3 rounded-lg border border-red-500">
                    <div className="font-bold mb-1">❌ Business Logic</div>
                    <p className="text-sm text-slate-300">No calculations, decisions, or rules</p>
                    <code className="text-xs text-red-300">// Don't: @if (price  100 && discount...)</code>
                  </div>
                  <div className="bg-red-950 bg-opacity-50 p-3 rounded-lg border border-red-500">
                    <div className="font-bold mb-1">❌ Data Access</div>
                    <p className="text-sm text-slate-300">Never call services or databases</p>
                    <code className="text-xs text-red-300">// Don't: @inject IProductService</code>
                  </div>
                  <div className="bg-red-950 bg-opacity-50 p-3 rounded-lg border border-red-500">
                    <div className="font-bold mb-1">❌ Complex Logic</div>
                    <p className="text-sm text-slate-300">Keep loops and conditions simple</p>
                    <code className="text-xs text-red-300">// Don't: Complex nested if/foreach</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900 to-pink-900 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-3">💡 The Golden Rule</h3>
              <p className="text-lg text-slate-200">
                <strong>If it requires "thinking" or "deciding", it doesn't belong in a View.</strong>
              </p>
              <p className="text-slate-300 mt-2">
                Views are translators: they translate ViewModels (data) into HTML (presentation). 
                All the "smart" work happens in Controllers, Application Layer, and Domain.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'flow' && (
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold">Data Flow Visualization</h3>
                  <p className="text-slate-400 text-sm">Watch how requests flow through Clean Architecture</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => startFlow('read')}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-sm"
                  >
                    <Play className="w-4 h-4" /> Read (GET)
                  </button>
                  <button
                    onClick={() => startFlow('create')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold text-sm"
                  >
                    <Play className="w-4 h-4" /> Create (POST)
                  </button>
                  <button
                    onClick={resetFlow}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-700 rounded-lg font-semibold text-sm"
                  >
                    <RefreshCw className="w-4 h-4" /> Reset
                  </button>
                </div>
              </div>

              <div className="mb-4 p-4 bg-blue-900 bg-opacity-30 rounded-lg border border-blue-500">
                <p className="text-sm font-bold mb-1">
                  Flow Type: {currentFlowType === 'read' ? '📖 READ Operation (GET Request)' : '✏️ CREATE Operation (POST Request)'}
                </p>
                <p className="text-xs text-slate-300">
                  {currentFlowType === 'read' 
                    ? 'Fetching and displaying data from the database' 
                    : 'Submitting form data and creating a new record'}
                </p>
              </div>

              <div className="space-y-3">
                {currentSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-4 rounded-lg transition-all duration-500 ${
                      index <= flowStep
                        ? `${step.color} shadow-lg scale-105`
                        : 'bg-slate-700 opacity-50'
                    }`}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white text-slate-900 font-bold flex items-center justify-center">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-base md:text-lg">{step.step}</div>
                      <div className="text-xs md:text-sm opacity-90">{step.desc}</div>
                      {index <= flowStep && (
                        <div className="text-xs mt-1 bg-white bg-opacity-20 px-2 py-1 rounded inline-block">
                          {step.detail}
                        </div>
                      )}
                    </div>
                    <div className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-xs font-semibold">
                      {step.layer}
                    </div>
                    {index < currentSteps.length - 1 && (
                      <ArrowRight className={`w-5 h-5 hidden md:block ${index < flowStep ? 'opacity-100' : 'opacity-20'}`} />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg border border-blue-400">
                <p className="text-sm font-bold mb-2">
                  📍 Current Step {flowStep + 1}/{currentSteps.length}
                </p>
                <p className="text-sm">
                  <strong>{currentSteps[flowStep]?.step}:</strong> {currentSteps[flowStep]?.detail}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">🔍 Understanding Each Layer</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-400 mb-2">Controller's Job</h4>
                  <ul className="text-sm space-y-1 text-slate-300">
                    <li>• Receives HTTP requests</li>
                    <li>• Validates input (ModelState)</li>
                    <li>• Calls Application layer</li>
                    <li>• Maps DTOs to ViewModels</li>
                    <li>• Returns appropriate view</li>
                  </ul>
                </div>
                <div className="bg-slate-900 p-4 rounded-lg">
                  <h4 className="font-bold text-pink-400 mb-2">View's Job</h4>
                  <ul className="text-sm space-y-1 text-slate-300">
                    <li>• Receives strongly-typed ViewModel</li>
                    <li>• Renders HTML using Razor syntax</li>
                    <li>• Displays data with @Model</li>
                    <li>• Creates forms for user input</li>
                    <li>• NO logic beyond display</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'interactive' && (
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-2">🎮 Interactive MVC Demo</h3>
              <p className="text-slate-300 mb-6 text-sm md:text-base">
                This simulates a real ASP.NET Core MVC application. Interact with it and see how Views, ViewModels, and Controllers work together!
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={handleViewProducts}
                  className="px-4 md:px-6 py-2 md:py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-sm md:text-base"
                >
                  📋 View All Products
                </button>
                <button
                  onClick={() => setShowingView('create')}
                  className="px-4 md:px-6 py-2 md:py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold text-sm md:text-base"
                >
                  ➕ Create New Product
                </button>
                <button
                  onClick={() => setShowingView('search')}
                  className="px-4 md:px-6 py-2 md:py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold text-sm md:text-base"
                >
                  🔍 Search & Filter
                </button>
              </div>

              <div className="bg-white text-slate-900 p-4 md:p-6 rounded-lg shadow-2xl">
                {showingView === 'list' && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl md:text-2xl font-bold">Products List</h2>
                      <span className="text-xs bg-slate-200 px-2 py-1 rounded">Index.cshtml</span>
                    </div>
                    <p className="text-xs md:text-sm text-slate-600 mb-4 font-mono">
                      @model List&lt;ProductViewModel&gt;
                    </p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr className="bg-slate-100">
                            <th className="border p-2 text-left">Name</th>
                            <th className="border p-2 text-left">Price</th>
                            <th className="border p-2 text-left">Category</th>
                            <th className="border p-2 text-left">Status</th>
                            <th className="border p-2 text-left">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map(product => (
                            <tr key={product.id} className="hover:bg-slate-50">
                              <td className="border p-2">{product.name}</td>
                              <td className="border p-2">
                                <span className="font-bold">${product.price.toFixed(2)}</span>
                                {product.discount > 0 && (
                                  <span className="ml-2 text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                                    -{product.discount}%
                                  </span>
                                )}
                              </td>
                              <td className="border p-2">{product.category}</td>
                              <td className="border p-2">
                                {product.inStock ? (
                                  <span className="text-green-600 font-semibold text-xs">✓ In Stock</span>
                                ) : (
                                  <span className="text-red-600 font-semibold text-xs">✗ Out of Stock</span>
                                )}
                              </td>
                              <td className="border p-2">
                                <button
                                  onClick={() => handleViewDetails(product)}
                                  className="text-blue-600 hover:underline text-sm"
                                >
                                  Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs md:text-sm">
                      <p className="font-bold mb-1">💡 View Explanation:</p>
                      <p className="mb-2">This view receives <code>List&lt;ProductViewModel&gt;</code> from the controller</p>
                      <code className="block bg-slate-100 p-2 rounded text-xs">
                        @foreach (var item in Model) - Loops through ViewModels<br/>
                        @item.Name, @item.Price - Displays properties<br/>
                        No business logic - just display!
                      </code>
                    </div>
                  </div>
                )}

                {showingView === 'details' && selectedProduct && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl md:text-2xl font-bold">Product Details</h2>
                      <span className="text-xs bg-slate-200 px-2 py-1 rounded">Details.cshtml</span>
                    </div>
                    <p className="text-xs md:text-sm text-slate-600 mb-4 font-mono">
                      @model ProductViewModel
                    </p>

                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg mb-4">
                      <h3 className="text-2xl font-bold mb-4">{selectedProduct.name}</h3>
                      
                      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-3 rounded shadow-sm">
                          <dt className="text-sm font-bold text-slate-600">Product ID</dt>
                          <dd className="text-lg">#{selectedProduct.id}</dd>
                        </div>
                        
                        <div className="bg-white p-3 rounded shadow-sm">
                          <dt className="text-sm font-bold text-slate-600">Price</dt>
                          <dd className="text-lg text-green-600 font-bold">
                            ${selectedProduct.price.toFixed(2)}
                            {selectedProduct.discount > 0 && (
                              <span className="ml-2 text-sm bg-red-100 text-red-600 px-2 py-1 rounded">
                                {selectedProduct.discount}% OFF
                              </span>
                            )}
                          </dd>
                        </div>
                        
                        <div className="bg-white p-3 rounded shadow-sm">
                          <dt className="text-sm font-bold text-slate-600">Category</dt>
                          <dd className="text-lg">{selectedProduct.category}</dd>
                        </div>
                        
                        <div className="bg-white p-3 rounded shadow-sm">
                          <dt className="text-sm font-bold text-slate-600">Availability</dt>
                          <dd className="text-lg">
                            {selectedProduct.inStock ? (
                              <span className="text-green-600 font-semibold">✓ In Stock</span>
                            ) : (
                              <span className="text-red-600 font-semibold">✗ Out of Stock</span>
                            )}
                          </dd>
                        </div>

                        {selectedProduct.discount > 0 && (
                          <div className="bg-white p-3 rounded shadow-sm md:col-span-2">
                            <dt className="text-sm font-bold text-slate-600">Final Price After Discount</dt>
                            <dd className="text-2xl text-green-600 font-bold">
                              ${(selectedProduct.price * (1 - selectedProduct.discount / 100)).toFixed(2)}
                            </dd>
                            <p className="text-xs text-slate-500 mt-1">
                              💡 Notice: This calculation happens in the ViewModel, NOT in the view!
                            </p>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowingView('list')}
                        className="px-4 py-2 bg-slate-600 text-white rounded hover:bg-slate-700"
                      >
                        ← Back to List
                      </button>
                      {selectedProduct.inStock && (
                        <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                          Add to Cart
                        </button>
                      )}
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs md:text-sm">
                      <p className="font-bold mb-1">💡 View Explanation:</p>
                      <p className="mb-2">This view receives a SINGLE <code>ProductViewModel</code></p>
                      <code className="block bg-slate-100 p-2 rounded text-xs">
                        @Model.Name - Displays product name<br/>
                        @Model.Price.ToString("C") - Formatted in ViewModel<br/>
                        @if (Model.InStock) - Simple display logic OK<br/>
                        Complex calculations? → Should be in ViewModel!
                      </code>
                    </div>
                  </div>
                )}

                {showingView === 'create' && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl md:text-2xl font-bold">Create New Product</h2>
                      <span className="text-xs bg-slate-200 px-2 py-1 rounded">Create.cshtml</span>
                    </div>
                    <p className="text-xs md:text-sm text-slate-600 mb-4 font-mono">
                      @model CreateProductViewModel
                    </p>

                    <div className="space-y-4">
                      <div>
                        <label className="block font-bold mb-1 text-sm">Product Name:</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className={`w-full border rounded px-3 py-2 text-sm ${
                            validationErrors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                          placeholder="Enter product name"
                        />
                        {validationErrors.name && (
                          <span className="text-red-600 text-xs mt-1 block">
                            {validationErrors.name}
                          </span>
                        )}
                        <p className="text-xs text-slate-500 mt-1">
                          &lt;input asp-for="Name" class="form-control" /&gt;<br/>
                          &lt;span asp-validation-for="Name"&gt;&lt;/span&gt;
                        </p>
                      </div>

                      <div>
                        <label className="block font-bold mb-1 text-sm">Price:</label>
                        <input
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          className={`w-full border rounded px-3 py-2 text-sm ${
                            validationErrors.price ? 'border-red-500' : 'border-slate-300'
                          }`}
                          placeholder="0.00"
                        />
                        {validationErrors.price && (
                          <span className="text-red-600 text-xs mt-1 block">
                            {validationErrors.price}
                          </span>
                        )}
                        <p className="text-xs text-slate-500 mt-1">
                          &lt;input asp-for="Price" type="number" /&gt;<br/>
                          &lt;span asp-validation-for="Price"&gt;&lt;/span&gt;
                        </p>
                      </div>

                      <div>
                        <label className="block font-bold mb-1 text-sm">Category:</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                          className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
                        >
                          <option value="Electronics">Electronics</option>
                          <option value="Furniture">Furniture</option>
                          <option value="Clothing">Clothing</option>
                          <option value="Books">Books</option>
                        </select>
                        <p className="text-xs text-slate-500 mt-1">
                          &lt;select asp-for="CategoryId" asp-items="Model.Categories"&gt;&lt;/select&gt;
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleCreateProduct}
                          className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold text-sm"
                        >
                          Create Product
                        </button>
                        <button
                          onClick={() => {
                            setShowingView('list');
                            setValidationErrors({});
                          }}
                          className="px-6 py-2 bg-slate-400 text-white rounded hover:bg-slate-500 text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs md:text-sm">
                      <p className="font-bold mb-1">💡 Form Explanation:</p>
                      <p className="mb-2">Form posts <code>CreateProductViewModel</code> back to controller</p>
                      <code className="block bg-slate-100 p-2 rounded text-xs">
                        1. User fills form<br/>
                        2. POST to Create action<br/>
                        3. Model binding populates ViewModel<br/>
                        4. Controller validates (ModelState.IsValid)<br/>
                        5. Maps to CreateProductCommand<br/>
                        6. Application layer handles business logic
                      </code>
                    </div>

                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-300 rounded text-xs">
                      <p className="font-bold mb-1">⚠️ Important Note:</p>
                      <p>Validation attributes like [Required], [Range] are on the ViewModel.
                      The View just displays validation messages - it doesn't validate!</p>
                    </div>
                  </div>
                )}

                {showingView === 'search' && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl md:text-2xl font-bold">Search & Filter</h2>
                      <span className="text-xs bg-slate-200 px-2 py-1 rounded">SearchResults.cshtml</span>
                    </div>

                    <div className="mb-4 space-y-3">
                      <div>
                        <label className="block font-bold mb-1 text-sm">Search by name:</label>
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
                          placeholder="Type product name..."
                        />
                      </div>

                      <div>
                        <label className="block font-bold mb-1 text-sm">Filter by category:</label>
                        <div className="flex gap-2 flex-wrap">
                          {categories.map(cat => (
                            <button
                              key={cat}
                              onClick={() => setFilterCategory(cat)}
                              className={`px-3 py-1 rounded text-sm ${
                                filterCategory === cat
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-3 p-2 bg-slate-100 rounded text-sm">
                      <strong>Results:</strong> {filteredProducts.length} product(s) found
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      {filteredProducts.map(product => (
                        <div key={product.id} className="border border-slate-300 rounded-lg p-4 hover:shadow-lg transition-shadow">
                          <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                          <p className="text-sm text-slate-600 mb-2">
                            <span className="font-semibold">Category:</span> {product.category}
                          </p>
                          <p className="text-lg font-bold text-green-600 mb-2">
                            ${product.price.toFixed(2)}
                          </p>
                          <button
                            onClick={() => handleViewDetails(product)}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            View Details →
                          </button>
                        </div>
                      ))}
                    </div>

                    {filteredProducts.length === 0 && (
                      <div className="text-center py-8 text-slate-500">
                        No products found matching your criteria
                      </div>
                    )}

                    <button
                      onClick={() => setShowingView('list')}
                      className="mt-4 px-4 py-2 bg-slate-600 text-white rounded hover:bg-slate-700 text-sm"
                    >
                      ← Back to Full List
                    </button>

                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs md:text-sm">
                      <p className="font-bold mb-1">💡 Search Pattern:</p>
                      <p className="mb-2">In real apps, filtering happens in the controller/application layer</p>
                      <code className="block bg-slate-100 p-2 rounded text-xs">
                        Controller: var query = new SearchProductsQuery &#123; Term = searchTerm &#125;;<br/>
                        Handler: Filter products in database<br/>
                        ViewModel: Pre-filtered list sent to view<br/>
                        View: Just displays the results!
                      </code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patterns' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-6 rounded-xl border border-blue-500">
              <h2 className="text-2xl font-bold mb-3">📚 Common MVC Patterns</h2>
              <p className="text-slate-200">
                These are the patterns you'll use every day when building MVC applications in Clean Architecture
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-blue-400">Pattern 1: List View</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Display collection of items</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller:</p>
                    <code className="text-xs text-green-300">
                      var dtos = await _mediator.Send(new GetProductsQuery());<br/>
                      var vms = _mapper.Map&lt;List&lt;ProductViewModel&gt;&gt;(dtos);<br/>
                      return View(vms);
                    </code>
                  </div>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">View:</p>
                    <code className="text-xs text-blue-300">
                      @model List&lt;ProductViewModel&gt;<br/>
                      @foreach (var item in Model) &#123;<br/>
                      &nbsp;&nbsp;&lt;div&gt;@item.Name&lt;/div&gt;<br/>
                      &#125;
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-green-400">Pattern 2: Details View</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Display single item details</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller:</p>
                    <code className="text-xs text-green-300">
                      var dto = await _mediator.Send(new GetProductQuery &#123; Id = id &#125;);<br/>
                      if (dto == null) return NotFound();<br/>
                      var vm = _mapper.Map&lt;ProductViewModel&gt;(dto);<br/>
                      return View(vm);
                    </code>
                  </div>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">View:</p>
                    <code className="text-xs text-blue-300">
                      @model ProductViewModel<br/>
                      &lt;h2&gt;@Model.Name&lt;/h2&gt;<br/>
                      &lt;p&gt;@Model.FormattedPrice&lt;/p&gt;
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-purple-400">Pattern 3: Create Form (GET)</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Display empty form</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller:</p>
                    <code className="text-xs text-green-300">
                      var vm = new CreateProductViewModel();<br/>
                      vm.Categories = await GetCategoriesSelectList();<br/>
                      return View(vm);
                    </code>
                  </div>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">View:</p>
                    <code className="text-xs text-blue-300">
                      @model CreateProductViewModel<br/>
                      &lt;input asp-for="Name" /&gt;<br/>
                      &lt;select asp-for="CategoryId" asp-items="Model.Categories" /&gt;
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-pink-400">Pattern 4: Create Form (POST)</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Handle form submission</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller:</p>
                    <code className="text-xs text-green-300">
                      if (!ModelState.IsValid) &#123;<br/>
                      &nbsp;&nbsp;vm.Categories = await GetCategories();<br/>
                      &nbsp;&nbsp;return View(vm); // Re-display form<br/>
                      &#125;<br/>
                      var cmd = _mapper.Map&lt;CreateProductCommand&gt;(vm);<br/>
                      await _mediator.Send(cmd);<br/>
                      return RedirectToAction(nameof(Index));
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-yellow-400">Pattern 5: Edit Form (GET)</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Display form with existing data</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller:</p>
                    <code className="text-xs text-green-300">
                      var dto = await _mediator.Send(new GetProductQuery &#123; Id = id &#125;);<br/>
                      var vm = _mapper.Map&lt;EditProductViewModel&gt;(dto);<br/>
                      vm.Categories = await GetCategoriesSelectList();<br/>
                      return View(vm);
                    </code>
                  </div>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">View:</p>
                    <code className="text-xs text-blue-300">
                      @model EditProductViewModel<br/>
                      &lt;input asp-for="Id" type="hidden" /&gt;<br/>
                      &lt;input asp-for="Name" value="@Model.Name" /&gt;
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-orange-400">Pattern 6: Delete Confirmation</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-slate-300"><strong>Use Case:</strong> Confirm before deletion</p>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller (GET):</p>
                    <code className="text-xs text-green-300">
                      var dto = await _mediator.Send(new GetProductQuery &#123; Id = id &#125;);<br/>
                      var vm = _mapper.Map&lt;ProductViewModel&gt;(dto);<br/>
                      return View(vm);
                    </code>
                  </div>
                  <div className="bg-slate-900 p-3 rounded">
                    <p className="text-xs text-slate-400 mb-2">Controller (POST):</p>
                    <code className="text-xs text-green-300">
                      await _mediator.Send(new DeleteProductCommand &#123; Id = id &#125;);<br/>
                      return RedirectToAction(nameof(Index));
                    </code>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900 to-pink-900 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-3">🔄 The PRG Pattern (Post-Redirect-Get)</h3>
              <p className="text-slate-200 mb-3">Always redirect after successful POST to prevent duplicate submissions:</p>
              <div className="bg-black bg-opacity-30 p-4 rounded">
                <code className="text-sm text-green-300">
                  [HttpPost]<br/>
                  public async Task&lt;IActionResult&gt; Create(CreateProductViewModel vm) &#123;<br/>
                  &nbsp;&nbsp;// Process...<br/>
                  &nbsp;&nbsp;return RedirectToAction(nameof(Index)); // ← PRG Pattern!<br/>
                  &#125;
                </code>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                ✓ Prevents browser "Resubmit form?" warning<br/>
                ✓ Prevents accidental duplicate submissions<br/>
                ✓ Provides clean URL after submission
              </p>
            </div>
          </div>
        )}

        {activeTab === 'mistakes' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-900 to-orange-900 p-6 rounded-xl border border-red-500">
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
                <AlertCircle className="w-7 h-7" />
                Common Mistakes & How to Fix Them
              </h2>
              <p className="text-slate-200">
                Learn from these common pitfalls that developers make when working with MVC Views
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #1: Business Logic in Views
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`@model Product
@{
    var discountedPrice = Model.Price;
    if (DateTime.Now.DayOfWeek == DayOfWeek.Monday) {
        discountedPrice *= 0.9m;
    }
    if (Model.Category == "Electronics") {
        discountedPrice *= 0.95m;
    }
}
<p>Price: @discountedPrice</p>`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: Complex business logic in view!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`// ViewModel
public class ProductViewModel {
    public string Name { get; set; }
    public decimal FinalPrice { get; set; } // Calculated in controller/service
    public string FormattedPrice => 
        FinalPrice.ToString("C");
}

// View
@model ProductViewModel
<p>Price: @Model.FormattedPrice</p>`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: View just displays pre-calculated data!</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #2: Calling Services in Views
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`@inject IProductService ProductService

@{
    var relatedProducts = 
        await ProductService
            .GetRelatedAsync(Model.Id);
}

@foreach (var item in relatedProducts) {
    <div>@item.Name</div>
}`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: View is accessing data layer directly!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`// Controller
var vm = new ProductViewModel {
    // ... other properties
    RelatedProducts = await _mediator
        .Send(new GetRelatedProductsQuery 
            { ProductId = id })
};

// View
@model ProductViewModel
@foreach (var item in Model.RelatedProducts) {
    <div>@item.Name</div>
}`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: Controller fetches all data, view displays it!</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #3: Not Reloading Dropdown Data on Validation Failure
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`[HttpPost]
public async Task<IActionResult> Create(
    CreateProductViewModel vm) {
    
    if (!ModelState.IsValid) {
        return View(vm); // ← Categories is null!
    }
    // ... process
}`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: Dropdown data lost, view crashes!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`[HttpPost]
public async Task<IActionResult> Create(
    CreateProductViewModel vm) {
    
    if (!ModelState.IsValid) {
        vm.Categories = 
            await GetCategoriesSelectList();
        return View(vm); // ← Reload data!
    }
    // ... process
}`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: Always reload dropdown/list data on failure!</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #4: Using Domain Entities Directly in Views
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`// Controller
var product = await _repository
    .GetByIdAsync(id);
return View(product); // Domain entity!

// View
@model Product // Domain model!
<h2>@Model.Name</h2>`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: Breaks Clean Architecture boundaries!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`// Controller
var dto = await _mediator.Send(
    new GetProductQuery { Id = id });
var vm = _mapper.Map<ProductViewModel>(dto);
return View(vm); // ViewModel!

// View
@model ProductViewModel
<h2>@Model.Name</h2>`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: Proper layer separation with ViewModel!</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #5: Complex Conditional Logic in Views
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`@if (Model.Price > 1000 && 
     Model.Quantity > 0 && 
     Model.Category == "Electronics" &&
     !Model.IsDiscontinued &&
     Model.Supplier.IsActive) {
    <button>Buy Now</button>
}`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: Complex business rules in view!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`// ViewModel
public bool CanPurchase { get; set; }
// Calculated in controller/service

// View
@if (Model.CanPurchase) {
    <button>Buy Now</button>
}`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: Simple display logic, complex logic elsewhere!</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Mistake #6: Forgetting AntiForgeryToken
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-950 bg-opacity-50 p-4 rounded border border-red-500">
                    <p className="font-bold text-red-300 mb-2">❌ WRONG:</p>
                    <code className="text-xs text-red-200 block whitespace-pre">
{`<div method="post">
    <input asp-for="Name" />
    <button type="submit">Save</button>
</div>
// No CSRF protection!`}
                    </code>
                    <p className="text-xs text-red-300 mt-2">Why wrong: Vulnerable to CSRF attacks!</p>
                  </div>
                  <div className="bg-green-950 bg-opacity-50 p-4 rounded border border-green-500">
                    <p className="font-bold text-green-300 mb-2">✅ CORRECT:</p>
                    <code className="text-xs text-green-200 block whitespace-pre">
{`<div asp-action="Create" method="post">
    @Html.AntiForgeryToken()
    <input asp-for="Name" />
    <button type="submit">Save</button>
</div>
// Protected!`}
                    </code>
                    <p className="text-xs text-green-300 mt-2">Why correct: CSRF protection enabled automatically!</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-900 to-orange-900 p-6 rounded-xl border border-yellow-500">
              <h3 className="text-xl font-bold mb-3">⚡ Quick Checklist: Is Your View Clean?</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">View uses strongly-typed @model</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">No service injection (@inject)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">Simple display logic only</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">Tag helpers used (asp-*)</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">No calculations/business rules</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">Validation messages displayed</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">AntiForgeryToken on forms</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-sm">Minimal C# code blocks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'best-practices' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-900 to-teal-900 p-6 rounded-xl border border-green-500">
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
                <Lightbulb className="w-7 h-7" />
                Best Practices & Pro Tips
              </h2>
              <p className="text-slate-200">
                Follow these practices to write maintainable, professional MVC code
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-green-500">
                <h3 className="text-xl font-bold mb-3 text-green-400">1. ViewModel Naming Convention</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-green-300 block">
                      ProductViewModel - for display<br/>
                      CreateProductViewModel - for creation<br/>
                      EditProductViewModel - for editing<br/>
                      ProductListViewModel - for lists<br/>
                      ProductDetailsViewModel - for details
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    Clear naming makes code self-documenting and easier to navigate
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-blue-500">
                <h3 className="text-xl font-bold mb-3 text-blue-400">2. Use Display Attributes</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-blue-300 block whitespace-pre">
{`public class ProductViewModel {
    [Display(Name = "Product Name")]
    public string Name { get; set; }
    
    [Display(Name = "Price (USD)")]
    [DisplayFormat(DataFormatString = "{0:C}")]
    public decimal Price { get; set; }
}`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    View automatically uses these for labels and formatting
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-purple-500">
                <h3 className="text-xl font-bold mb-3 text-purple-400">3. Computed Properties in ViewModels</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-purple-300 block whitespace-pre">
{`public class ProductViewModel {
    public decimal Price { get; set; }
    public int Discount { get; set; }
    
    // Computed property
    public decimal FinalPrice => 
        Price * (1 - Discount / 100m);
    
    public string FormattedPrice => 
        FinalPrice.ToString("C");
    
    public bool IsOnSale => Discount > 0;
}`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    Do calculations in ViewModel, not in View
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-pink-500">
                <h3 className="text-xl font-bold mb-3 text-pink-400">4. Use Partial Views for Reusability</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-pink-300 block whitespace-pre">
{`// _ProductCard.cshtml
@model ProductViewModel
<div class="card">
    <h3>@Model.Name</h3>
    <p>@Model.FormattedPrice</p>
</div>

// Usage in any view
<partial name="_ProductCard" model="product" />`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    DRY principle - reuse common UI components
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-yellow-500">
                <h3 className="text-xl font-bold mb-3 text-yellow-400">5. ViewData for Small Bits of Data</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-yellow-300 block whitespace-pre">
{`// Controller
ViewData["Title"] = "Product List";
ViewData["PageSize"] = 20;

// View
<h1>@ViewData["Title"]</h1>

// Better: Use ViewModel for type safety
public class ProductListViewModel {
    public string Title { get; set; }
    public List<ProductViewModel> Products { get; set; }
}`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    Prefer strongly-typed ViewModels over ViewData
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-orange-500">
                <h3 className="text-xl font-bold mb-3 text-orange-400">6. Client-Side Validation</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-orange-300 block whitespace-pre">
{`// Add at bottom of form view
@section Scripts {
    <partial name="_ValidationScriptsPartial" />
}

// ViewModel with validation
[Required(ErrorMessage = "Name is required")]
[StringLength(100)]
public string Name { get; set; }`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    Provides immediate feedback to users
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-xl font-bold mb-3 text-red-400">7. Handle Null Models Gracefully</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-red-300 block whitespace-pre">
{`@model ProductViewModel

@if (Model == null) {
    <p>Product not found</p>
} else {
    <h2>@Model.Name</h2>
    <p>@Model.FormattedPrice</p>
}

// Better: Controller returns NotFound()
// View always has valid model`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    Controller should handle nulls, not the view
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-teal-500">
                <h3 className="text-xl font-bold mb-3 text-teal-400">8. Use View Components for Complex Widgets</h3>
                <div className="space-y-2">
                  <div className="bg-slate-900 p-3 rounded">
                    <code className="text-xs text-teal-300 block whitespace-pre">
{`// When you need data in a widget
public class CartSummaryViewComponent : ViewComponent {
    public async Task<IViewComponentResult> InvokeAsync() {
        var items = await GetCartItems();
        return View(items);
    }
}

// Usage
<vc:cart-summary></vc:cart-summary>`}
                    </code>
                  </div>
                  <p className="text-sm text-slate-300">
                    For widgets that need their own data logic
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-purple-900 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4">📋 Complete Example: Production-Ready Controller & View</h3>
              <div className="space-y-4">
                <div className="bg-slate-900 p-4 rounded">
                  <p className="text-sm font-bold text-blue-400 mb-2">Controller:</p>
                  <code className="text-xs text-green-300 block whitespace-pre overflow-x-auto">
{`public class ProductsController : Controller
{
    private readonly IMediator _mediator;
    private readonly IMapper _mapper;
    
    [HttpGet]
    public async Task<IActionResult> Index(string search, string category)
    {
        var query = new GetProductsQuery 
        { 
            SearchTerm = search, 
            Category = category 
        };
        
        var dtos = await _mediator.Send(query);
        var viewModels = _mapper.Map<List<ProductViewModel>>(dtos);
        
        var vm = new ProductListViewModel
        {
            Products = viewModels,
            SearchTerm = search,
            SelectedCategory = category,
            Categories = await GetCategoriesAsync()
        };
        
        return View(vm);
    }
    
    [HttpGet]
    public async Task<IActionResult> Create()
    {
        var vm = new CreateProductViewModel
        {
            Categories = await GetCategoriesAsync()
        };
        return View(vm);
    }
    
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(CreateProductViewModel vm)
    {
        if (!ModelState.IsValid)
        {
            vm.Categories = await GetCategoriesAsync(); // Reload!
            return View(vm);
        }
        
        var command = _mapper.Map<CreateProductCommand>(vm);
        var result = await _mediator.Send(command);
        
        TempData["Success"] = "Product created successfully!";
        return RedirectToAction(nameof(Details), new { id = result.Id });
    }
    
    private async Task<SelectList> GetCategoriesAsync()
    {
        var categories = await _mediator.Send(new GetCategoriesQuery());
        return new SelectList(categories, "Id", "Name");
    }
}`}
                  </code>
                </div>

                <div className="bg-slate-900 p-4 rounded">
                  <p className="text-sm font-bold text-pink-400 mb-2">View (Index.cshtml):</p>
                  <code className="text-xs text-blue-300 block whitespace-pre overflow-x-auto">
{`@model ProductListViewModel

@{
    ViewData["Title"] = "Products";
}

<h1>@ViewData["Title"]</h1>

@if (TempData["Success"] != null)
{
    <div class="alert alert-success">@TempData["Success"]</div>
}

<div asp-action="Index" method="get">
    <input asp-for="SearchTerm" placeholder="Search products..." />
    <select asp-for="SelectedCategory" asp-items="Model.Categories">
        <option value="">All Categories</option>
    </select>
    <button type="submit">Search</button>
</div>

<a asp-action="Create" class="btn btn-primary">Create New</a>

<table class="table">
    <thead>
        <tr>
            <th>@Html.DisplayNameFor(m => m.Products[0].Name)</th>
            <th>@Html.DisplayNameFor(m => m.Products[0].Price)</th>
            <th>Actions</th>
        </tr>
    </thead>
    <tbody>
        @foreach (var product in Model.Products)
        {
            <tr>
                <td>@product.Name</td>
                <td>@product.FormattedPrice</td>
                <td>
                    <a asp-action="Details" asp-route-id="@product.Id">Details</a> |
                    <a asp-action="Edit" asp-route-id="@product.Id">Edit</a>
                </td>
            </tr>
        }
    </tbody>
</table>`}
                  </code>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900 to-pink-900 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-3">🎯 Key Takeaways</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Always use strongly-typed ViewModels</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Keep views simple - display only</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Use Tag Helpers everywhere</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Reload dropdown data on validation failure</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Use PRG pattern after POST</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Add AntiForgeryToken to forms</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Computed properties in ViewModels</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-400 font-bold">✓</span>
                    <span>Never inject services in views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;