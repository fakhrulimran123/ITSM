import React, { useEffect, useState } from "react";
import { 
  Eye, 
  Edit2, 
  Trash2,
  Laptop,
  Tag,
  Calendar,
  Settings,
  Package,
  Hash,
  FileText,
  MapPin,
  Users,
  Zap,
  X,
  Building,
} from "lucide-react";
import type { Asset } from "../types";
import "./AssetList.css";

const API_BASE = "http://localhost:3000/api";

interface AssetListProps {
  isDarkMode: boolean;
}

const AssetList: React.FC<AssetListProps> = ({ isDarkMode }) => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [formData, setFormData] = useState<Partial<Asset>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState<Partial<Asset>>({});
  const [viewingAsset, setViewingAsset] = useState<Asset | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // --- Sorting state ---
  const [sortConfig, setSortConfig] = useState<{ key: keyof Asset | null; direction: "asc" | "desc" }>({
    key: null,
    direction: "asc",
  });

  const handleSort = (key: keyof Asset) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const sortedAssets = [...assets].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aValue = a[sortConfig.key] || "";
    const bValue = b[sortConfig.key] || "";
    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  // --- Pagination state ---
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 13;
  const totalPages = Math.ceil(sortedAssets.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedAssets = sortedAssets.slice(startIndex, endIndex);

  // --- Fetch assets ---
  const fetchAssets = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/assets`);
      if (!response.ok) throw new Error("Failed to fetch assets");
      const data = await response.json();
      setAssets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  // --- Delete asset ---
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this asset?")) return;
    try {
      const response = await fetch(`${API_BASE}/assets/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete asset");
      await fetchAssets();
    } catch (err) {
      alert("Error deleting asset.");
    }
  };

  // --- Edit modal handlers ---
  const openEditModal = (asset: Asset) => {
    setEditingAsset(asset);
    setFormData(asset);
    setIsModalOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAsset) return;
    try {
      const response = await fetch(`${API_BASE}/assets/${editingAsset._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to update asset");
      await fetchAssets();
      setIsModalOpen(false);
      setEditingAsset(null);
    } catch (err) {
      alert("Error updating asset.");
    }
  };

  // --- Add asset modal handlers ---
  const openAddModal = () => {
    setAddFormData({});
    setIsAddModalOpen(true);
  };

  const handleAddChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddFormData({ ...addFormData, [e.target.name]: e.target.value });
  };

  const handleAddAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Filter out empty fields to avoid sending empty strings
      const cleanData = Object.fromEntries(
        Object.entries(addFormData).filter(([_, value]) => value !== "" && value !== null && value !== undefined)
      );

      const response = await fetch(`${API_BASE}/assets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add asset");
      }
      
      await fetchAssets();
      setIsAddModalOpen(false);
      setAddFormData({});
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      alert(`Error adding asset: ${message}`);
      console.error("Add asset error:", err);
    }
  };

  // --- View asset modal handler ---
  const openViewModal = (asset: Asset) => {
    setViewingAsset(asset);
    setIsViewModalOpen(true);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  // --- Render table ---
  return (
    <div className="asset-page">
      <div className="asset-header">
        <h2 className="page-title">Asset List</h2>
        <button className="add-asset-btn" onClick={openAddModal}>+ Add Asset</button>
      </div>

      <table className="asset-table">
        <thead>
          <tr>
            <th className="no-column">No.</th>
            <th className={sortConfig.key === "assetTagId" ? "sorted" : ""}>
              <button className="sort-btn" onClick={() => handleSort("assetTagId")}>
                Asset Tag ID
                {sortConfig.key === "assetTagId" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </button>
            </th>
            <th className={sortConfig.key === "type" ? "sorted" : ""}>
              <button className="sort-btn" onClick={() => handleSort("type")}>
                Device Type
                {sortConfig.key === "type" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </button>
            </th>
            <th className={sortConfig.key === "model" ? "sorted" : ""}>
              <button className="sort-btn" onClick={() => handleSort("model")}>
                Model
                {sortConfig.key === "model" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </button>
            </th>
            <th className={sortConfig.key === "user" ? "sorted" : ""}>
              <button className="sort-btn" onClick={() => handleSort("user")}>
                User
                {sortConfig.key === "user" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </button>
            </th>
            <th className={sortConfig.key === "status" ? "sorted" : ""}>
              <button className="sort-btn" onClick={() => handleSort("status")}>
                Status
                {sortConfig.key === "status" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </button>
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedAssets.map((asset, index) => (
            <tr key={asset._id}>
              <td className="no-column">{startIndex + index + 1}</td>
              <td>{asset.assetTagId}</td>
              <td>{asset.type}</td>
              <td>{asset.model}</td>
              <td>{asset.user}</td>
              <td>
                <span className={`status-badge ${asset.status?.toLowerCase().replace(/\s/g, "-")}`}>
                  {asset.status}
                </span>
              </td>
              <td className="actions">
                <button className="view-btn icon-btn" onClick={() => openViewModal(asset)} title="View"><Eye size={18} /></button>
                <button className="edit-btn icon-btn" onClick={() => openEditModal(asset)} title="Edit"><Edit2 size={18} /></button>
                <button className="delete-btn icon-btn" onClick={() => handleDelete(asset._id)} title="Delete"><Trash2 size={18} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingAsset && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Asset</h3>
            <form onSubmit={handleUpdate}>
              <label>
                Asset Tag ID
                <input name="assetTagId" value={formData.assetTagId || ""} onChange={handleChange} />
              </label>
              <label>
                Device Type
                <select name="type" value={formData.type || ""} onChange={handleChange}>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop">Desktop</option>
                  <option value="Printer">Printer</option>
                  <option value="Server">Server</option>
                </select>
              </label>
              <label>
                Year
                <input name="year" value={formData.year || ""} onChange={handleChange} />
              </label>
              <label>
                OS Version
                <input name="osVersion" value={formData.osVersion || ""} onChange={handleChange} />
              </label>
              <label>
                Brand
                <input name="brand" value={formData.brand || ""} onChange={handleChange} />
              </label>
              <label>
                Model
                <input name="model" value={formData.model || ""} onChange={handleChange} />
              </label>
              <label>
                Serial No
                <input name="serialNo" value={formData.serialNo || ""} onChange={handleChange} />
              </label>
              <label>
                Description
                <input name="description" value={formData.description || ""} onChange={handleChange} />
              </label>
              <label>
                Site
                <select name="site" value={formData.site || ""} onChange={handleChange}>
                  <option value="">Select Site</option>
                  <option value="R1">R1</option>
                  <option value="R2">R2</option>
                  <option value="R3">R3</option>
                  <option value="R5">R5</option>
                  <option value="R6">R6</option>
                  <option value="R7">R7</option>
                </select>
              </label>
              <label>
                Department
                <select name="department" value={formData.department || ""} onChange={handleChange}>
                  <option value="">Select Department</option>
                  <option value="ITMARKETING">ITMARKETING</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="CSDISTRI">CSDISTRI</option>
                  <option value="CORPAFFAIR">CORPAFFAIR</option>
                  <option value="SALES">SALES</option>
                </select>
              </label>
              <label>
                User
                <input name="user" value={formData.user || ""} onChange={handleChange} />
              </label>
              <label>
                Kaspersky Remarks
                <input name="kasperskyRemarks" value={formData.kasperskyRemarks || ""} onChange={handleChange} />
              </label>
              <label>
                Status
                <select name="status" value={formData.status || ""} onChange={handleChange}>
                  <option value="In Use">In Use</option>
                  <option value="In Repair">In Repair</option>
                  <option value="Out of Service">Out of Service</option>
                  <option value="In Storage">In Storage</option>
                  <option value="Disposed">Disposed</option>
                </select>
              </label>

              <div className="modal-buttons">
                <button type="button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Asset Modal */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Asset</h3>
            <form onSubmit={handleAddAsset}>
              <label>
                Asset Tag ID
                <input name="assetTagId" value={addFormData.assetTagId || ""} onChange={handleAddChange} required />
              </label>
              <label>
                Device Type
                <select name="type" value={addFormData.type || ""} onChange={handleAddChange} required>
                  <option value="">Select Type</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop">Desktop</option>
                  <option value="Printer">Printer</option>
                  <option value="Server">Server</option>
                </select>
              </label>
              <label>
                Year
                <input name="year" value={addFormData.year || ""} onChange={handleAddChange} />
              </label>
              <label>
                OS Version
                <input name="osVersion" value={addFormData.osVersion || ""} onChange={handleAddChange} />
              </label>
              <label>
                Brand
                <input name="brand" value={addFormData.brand || ""} onChange={handleAddChange} />
              </label>
              <label>
                Model
                <input name="model" value={addFormData.model || ""} onChange={handleAddChange} />
              </label>
              <label>
                Serial No
                <input name="serialNo" value={addFormData.serialNo || ""} onChange={handleAddChange} />
              </label>
              <label>
                Description
                <input name="description" value={addFormData.description || ""} onChange={handleAddChange} />
              </label>
              <label>
                Site
                <select name="site" value={addFormData.site || ""} onChange={handleAddChange} required>
                  <option value="">Select Site</option>
                  <option value="R1">R1</option>
                  <option value="R2">R2</option>
                  <option value="R3">R3</option>
                  <option value="R5">R5</option>
                  <option value="R6">R6</option>
                  <option value="R7">R7</option>
                </select>
              </label>
              <label>
                Department
                <select name="department" value={addFormData.department || ""} onChange={handleAddChange} required>
                  <option value="">Select Department</option>
                  <option value="ITMARKETING">ITMARKETING</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="CSDISTRI">CSDISTRI</option>
                  <option value="CORPAFFAIR">CORPAFFAIR</option>
                  <option value="SALES">SALES</option>
                </select>
              </label>
              <label>
                User
                <input name="user" value={addFormData.user || ""} onChange={handleAddChange} />
              </label>
              <label>
                Kaspersky Remarks
                <input name="kasperskyRemarks" value={addFormData.kasperskyRemarks || ""} onChange={handleAddChange} />
              </label>
              <label>
                Status
                <select name="status" value={addFormData.status || ""} onChange={handleAddChange} required>
                  <option value="">Select Status</option>
                  <option value="In Use">In Use</option>
                  <option value="In Repair">In Repair</option>
                  <option value="Out of Service">Out of Service</option>
                  <option value="In Storage">In Storage</option>
                  <option value="Disposed">Disposed</option>
                </select>
              </label>

              <div className="modal-buttons">
                <button type="button" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                <button type="submit">Add Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Asset Modal */}
      {isViewModalOpen && viewingAsset && (
        <div className="modal-overlay" onClick={() => setIsViewModalOpen(false)}>
          <div className="modal-card modal-card-treemap" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-icon" onClick={() => setIsViewModalOpen(false)}>
              <X size={24} />
            </button>

            {/* Primary Info Card - Large */}
            <div className="treemap-card primary-card">
              <div className="card-header">
                <div className="card-icon"><Laptop size={28} /></div>
                <div className="card-info">
                  <span className="card-label">Device</span>
                  <h2 className="card-title">{viewingAsset.type}</h2>
                </div>
              </div>
              <div className="card-status">
                <span className={`status-badge ${viewingAsset.status?.toLowerCase().replace(/\s/g, "-")}`}>
                  {viewingAsset.status}
                </span>
              </div>
            </div>

            {/* Secondary Row - Asset ID & Year */}
            <div className="treemap-row">
              <div className="treemap-card secondary-card">
                <Tag size={20} className="card-icon" />
                <span className="card-label">Asset Tag</span>
                <span className="card-value">{viewingAsset.assetTagId}</span>
              </div>
              <div className="treemap-card secondary-card">
                <Calendar size={20} className="card-icon" />
                <span className="card-label">Year</span>
                <span className="card-value">{viewingAsset.year || "N/A"}</span>
              </div>
            </div>

            {/* Hardware Details Row */}
            <div className="treemap-row">
              <div className="treemap-card content-card">
                <Package size={20} className="card-icon" />
                <span className="card-label">Brand</span>
                <span className="card-value">{viewingAsset.brand || "N/A"}</span>
              </div>
              <div className="treemap-card content-card">
                <Hash size={20} className="card-icon" />
                <span className="card-label">Model</span>
                <span className="card-value">{viewingAsset.model || "N/A"}</span>
              </div>
              <div className="treemap-card content-card">
                <Hash size={20} className="card-icon" />
                <span className="card-label">Serial No</span>
                <span className="card-value">{viewingAsset.serialNo || "N/A"}</span>
              </div>
            </div>

            {/* Assignment Row */}
            <div className="treemap-row">
              <div className="treemap-card content-card">
                <Building size={20} className="card-icon" />
                <span className="card-label">Department</span>
                <span className="card-value">{viewingAsset.department || "N/A"}</span>
              </div>
              <div className="treemap-card content-card">
                <MapPin size={20} className="card-icon" />
                <span className="card-label">Site</span>
                <span className="card-value">{viewingAsset.site || "N/A"}</span>
              </div>
              <div className="treemap-card content-card">
                <Users size={20} className="card-icon" />
                <span className="card-label">User</span>
                <span className="card-value">{viewingAsset.user || "N/A"}</span>
              </div>
            </div>

            {/* Software & Remarks Row */}
            <div className="treemap-row">
              <div className="treemap-card content-card">
                <Settings size={20} className="card-icon" />
                <span className="card-label">OS Version</span>
                <span className="card-value">{viewingAsset.osVersion || "N/A"}</span>
              </div>
              <div className="treemap-card content-card">
                <Zap size={20} className="card-icon" />
                <span className="card-label">Kaspersky</span>
                <span className="card-value">{viewingAsset.kasperskyRemarks || "N/A"}</span>
              </div>
            </div>

            {/* Description - Full Width */}
            <div className="treemap-card full-width-card">
              <FileText size={20} className="card-icon" />
              <span className="card-label">Description</span>
              <span className="card-value card-value-long">{viewingAsset.description || "N/A"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetList;