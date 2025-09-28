import React, { useState } from 'react';
import { StorageOfferFormProps, StorageOfferFormState } from '../types';

const StorageOfferForm: React.FC<StorageOfferFormProps> = ({ onOffer }) => {

  const [form, setForm] = useState<StorageOfferFormState>({
    provider: '',
    capacity: 100,
    price: 0.01,
    location: '',
    redundancy: 'standard',
    compliance: [],
    tags: [],
    description: '',
  });

  // Real-time validation state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Advanced onChange handler for all fields
  type FieldName = keyof StorageOfferFormState;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let newValue: string | number | string[] = value;
    if (name === 'capacity' || name === 'price') {
      newValue = Number(value);
    }
    setForm(prev => ({ ...prev, [name]: newValue } as StorageOfferFormState));
    // Live validation
    validateField(name as FieldName, newValue);
  };

  // Live validation logic
  const validateField = (name: FieldName, value: string | number | string[]) => {
    let error = '';
    if (name === 'provider' && !value) error = 'Provider is required.';
    if (name === 'capacity' && (typeof value !== 'number' || value < 1)) error = 'Capacity must be at least 1 GB.';
    if (name === 'price' && (typeof value !== 'number' || value <= 0)) error = 'Price must be positive.';
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Validate all fields before submit
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.provider) newErrors.provider = 'Provider is required.';
    if (!form.capacity || form.capacity < 1) newErrors.capacity = 'Capacity must be at least 1 GB.';
    if (!form.price || form.price <= 0) newErrors.price = 'Price must be positive.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    onOffer(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-semibold">Provider</label>
        <input name="provider" value={form.provider} onChange={handleChange} className="input input-bordered w-full" />
        {errors.provider && <span className="text-red-500 text-xs">{errors.provider}</span>}
      </div>
      <div>
        <label className="block font-semibold">Capacity (GB)</label>
        <input name="capacity" type="number" value={form.capacity} min={1} onChange={handleChange} className="input input-bordered w-full" />
        {errors.capacity && <span className="text-red-500 text-xs">{errors.capacity}</span>}
      </div>
      <div>
        <label className="block font-semibold">Price (per GB)</label>
        <input name="price" type="number" value={form.price} min={0.01} step={0.01} onChange={handleChange} className="input input-bordered w-full" />
        {errors.price && <span className="text-red-500 text-xs">{errors.price}</span>}
      </div>
      <div>
        <label className="block font-semibold">Location</label>
        <input name="location" value={form.location} onChange={handleChange} className="input input-bordered w-full" />
      </div>
      <div>
        <label className="block font-semibold">Redundancy</label>
        <select name="redundancy" value={form.redundancy} onChange={handleChange} className="input input-bordered w-full">
          <option value="standard">Standard</option>
          <option value="high">High</option>
          <option value="geo">Geo-Redundant</option>
        </select>
      </div>
      <div>
        <label className="block font-semibold">Compliance</label>
        <input name="compliance" value={form.compliance.join(", ")} onChange={e => setForm(prev => ({ ...prev, compliance: e.target.value.split(",").map(s => s.trim()) }))} className="input input-bordered w-full" placeholder="e.g. GDPR, HIPAA" />
      </div>
      <div>
        <label className="block font-semibold">Tags</label>
        <input name="tags" value={form.tags.join(", ")} onChange={e => setForm(prev => ({ ...prev, tags: e.target.value.split(",").map(s => s.trim()) }))} className="input input-bordered w-full" placeholder="e.g. fast, encrypted" />
      </div>
      <div>
        <label className="block font-semibold">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="input input-bordered w-full" />
      </div>
      <button type="submit" className="btn btn-primary">Offer Storage</button>
    </form>
  );
};

export default StorageOfferForm;
