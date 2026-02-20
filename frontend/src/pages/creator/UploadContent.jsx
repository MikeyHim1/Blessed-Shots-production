import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createContent, updateContent, listMyContent} from "../../services/contentService";
import { CONTENT_TYPES, CONTENT_ACCESS } from "../../utils/constants";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import "../../styles/UploadContent.css";

const UploadContent = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // For editing existing content
  const isEditing = !!id;

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    type: CONTENT_TYPES.VIDEO,
    access: CONTENT_ACCESS.FREE,
    priceKES: "",
    vimeoId: "",
    videoUrl: "",
  });

  const [errors, setErrors] = useState({});

  // Load existing content if editing
  useEffect(() => {
    if (isEditing) {
      loadContent();
    }
  }, [id]);

  const loadContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await listMyContent();
      const item = items.find((c) => c.id === id);
      
      if (!item) {
        setError("Content not found");
        return;
      }

      // Check if content is editable
      if (item.status !== "DRAFT" && item.status !== "REJECTED") {
        setError("This content cannot be edited in its current status");
        return;
      }

      setFormData({
        title: item.title || "",
        slug: item.slug || "",
        description: item.description || "",
        type: item.type || CONTENT_TYPES.VIDEO,
        access: item.access || CONTENT_ACCESS.FREE,
        priceKES: item.priceKES || "",
        vimeoId: item.vimeoId || "",
        videoUrl: item.videoUrl || "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Auto-generate slug from title
    if (name === "title" && !isEditing) {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      setFormData((prev) => ({ ...prev, slug }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    }

    if (formData.access === CONTENT_ACCESS.PAID) {
      const price = parseFloat(formData.priceKES);
      if (!price || price <= 0) {
        newErrors.priceKES = "Price must be greater than 0";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveDraft = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const payload = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim() || undefined,
        type: formData.type,
        access: formData.access,
        priceKES: formData.access === CONTENT_ACCESS.PAID ? parseFloat(formData.priceKES) : 0,
        vimeoId: formData.vimeoId.trim() || undefined,
        videoUrl: formData.videoUrl.trim() || undefined,
      };

      if (isEditing) {
        await updateContent(id, payload);
      } else {
        await createContent(payload);
      }

      navigate("/creator/my-content");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="upload-loading">
        <Loader />
        <p>Loading content...</p>
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="upload-error">
        <h2>Error</h2>
        <p>{error}</p>
        <Button onClick={() => navigate("/creator/my-content")}>Back to My Content</Button>
      </div>
    );
  }

  return (
    <div className="upload-container">
      <div className="upload-header">
        <h1>{isEditing ? "Edit Content" : "Upload New Content"}</h1>
        <p className="upload-subtitle">
          {isEditing ? "Update your content details" : "Create a new draft"}
        </p>
      </div>

      <form className="upload-form" onSubmit={handleSaveDraft}>
        {error && (
          <div className="form-error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Title */}
        <div className="form-group">
          <label htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={errors.title ? "input-error" : ""}
            placeholder="Enter content title"
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        {/* Slug */}
        <div className="form-group">
          <label htmlFor="slug">
            Slug <span className="required">*</span>
          </label>
          <input
            type="text"
            id="slug"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            className={errors.slug ? "input-error" : ""}
            placeholder="url-friendly-slug"
          />
          {errors.slug && <span className="error-text">{errors.slug}</span>}
          <span className="help-text">Used in the URL. Auto-generated from title.</span>
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Brief description of your content"
          />
        </div>

        {/* Type */}
        <div className="form-group">
          <label htmlFor="type">Content Type</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value={CONTENT_TYPES.VIDEO}>Video</option>
            <option value={CONTENT_TYPES.AUDIO}>Audio</option>
          </select>
        </div>

        {/* Access */}
        <div className="form-group">
          <label htmlFor="access">Access Type</label>
          <select
            id="access"
            name="access"
            value={formData.access}
            onChange={handleChange}
          >
            <option value={CONTENT_ACCESS.FREE}>Free</option>
            <option value={CONTENT_ACCESS.PAID}>Paid</option>
          </select>
        </div>

        {/* Price (only if PAID) */}
        {formData.access === CONTENT_ACCESS.PAID && (
          <div className="form-group">
            <label htmlFor="priceKES">
              Price (KES) <span className="required">*</span>
            </label>
            <input
              type="number"
              id="priceKES"
              name="priceKES"
              value={formData.priceKES}
              onChange={handleChange}
              className={errors.priceKES ? "input-error" : ""}
              placeholder="500"
              min="1"
              step="1"
            />
            {errors.priceKES && <span className="error-text">{errors.priceKES}</span>}
          </div>
        )}

        {/* Vimeo ID */}
        <div className="form-group">
          <label htmlFor="vimeoId">Vimeo ID</label>
          <input
            type="text"
            id="vimeoId"
            name="vimeoId"
            value={formData.vimeoId}
            onChange={handleChange}
            placeholder="123456789"
          />
          <span className="help-text">
            The numeric ID from your Vimeo video URL (e.g., vimeo.com/123456789)
          </span>
        </div>

        {/* Video URL */}
        <div className="form-group">
          <label htmlFor="videoUrl">Video URL (Alternative)</label>
          <input
            type="url"
            id="videoUrl"
            name="videoUrl"
            value={formData.videoUrl}
            onChange={handleChange}
            placeholder="https://example.com/video.mp4"
          />
          <span className="help-text">
            If not using Vimeo, provide a direct video URL
          </span>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate("/creator/my-content")}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Saving..." : isEditing ? "Update Draft" : "Save as Draft"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UploadContent;