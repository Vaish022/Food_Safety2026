import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductConfig } from '../../types';
import { X, Plus, Trash2, Edit2, Check, Settings2 } from 'lucide-react';

interface ProductConfigManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProductConfigManager: React.FC<ProductConfigManagerProps> = ({
  isOpen,
  onClose
}) => {
  const { productConfigs, updateProductConfigs } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newConfig, setNewConfig] = useState<Partial<ProductConfig>>({
    product_name: '',
    category: 'Vegetable',
    min_temperature: 8,
    max_temperature: 12,
    ideal_humidity_min: 85,
    ideal_humidity_max: 95,
    default_shelf_life_days: 14,
    icon: '🥦'
  });

  if (!isOpen) return null;

  const handleAddProduct = () => {
    if (!newConfig.product_name) return;
    const config: ProductConfig = {
      id: `prod_${Date.now()}`,
      product_name: newConfig.product_name,
      category: newConfig.category || 'Vegetable',
      min_temperature: Number(newConfig.min_temperature) || 10,
      max_temperature: Number(newConfig.max_temperature) || 14,
      ideal_humidity_min: Number(newConfig.ideal_humidity_min) || 85,
      ideal_humidity_max: Number(newConfig.ideal_humidity_max) || 95,
      max_storage_days: Number(newConfig.default_shelf_life_days) || 14,
      default_shelf_life_days: Number(newConfig.default_shelf_life_days) || 14,
      icon: newConfig.icon || '🥬',
      respiration_rate: 'Medium'
    };

    updateProductConfigs([...productConfigs, config]);
    setNewConfig({
      product_name: '',
      category: 'Vegetable',
      min_temperature: 8,
      max_temperature: 12,
      ideal_humidity_min: 85,
      ideal_humidity_max: 95,
      default_shelf_life_days: 14,
      icon: '🥦'
    });
  };

  const handleDelete = (id: string) => {
    updateProductConfigs(productConfigs.filter(c => c.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl border border-[#E8E6DA] w-full max-w-2xl overflow-hidden shadow-2xl my-auto">
        <div className="bg-[#1E3A1D] text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
              <Settings2 className="w-5 h-5 text-[#A7F3D0]" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">Produce Climate & Shelf Life Profiles</h3>
              <p className="text-xs text-white/80">Configure safe temperature ranges and shelf life baselines</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* List of current presets */}
          <div className="space-y-2.5">
            {productConfigs.map((cfg) => (
              <div key={cfg.id} className="p-3 bg-[#FDFCF8] rounded-2xl border border-[#E8E6DA] flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{cfg.icon}</span>
                  <div>
                    <h4 className="font-bold text-[#2D3129]">{cfg.product_name}</h4>
                    <p className="text-[#7A786E] text-[11px]">
                      Safe Temp: {cfg.min_temperature}°C – {cfg.max_temperature}°C • Humidity: {cfg.ideal_humidity_min}%–{cfg.ideal_humidity_max}% • Base Shelf Life: {cfg.default_shelf_life_days} days
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(cfg.id)}
                  className="p-1.5 text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition"
                  title="Remove Profile"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Preset Form */}
          <div className="bg-[#F9F8F3] p-4 rounded-2xl border border-[#E8E6DA] space-y-3">
            <h4 className="font-bold text-xs text-[#2D3129] uppercase tracking-wider">
              Add New Produce Preset
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <input
                type="text"
                placeholder="Produce Name (e.g. Alphonso Mango)"
                value={newConfig.product_name}
                onChange={(e) => setNewConfig({ ...newConfig, product_name: e.target.value })}
                className="px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] focus:outline-none focus:border-[#2D5A27] text-xs"
              />

              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  placeholder="Min Temp"
                  value={newConfig.min_temperature}
                  onChange={(e) => setNewConfig({ ...newConfig, min_temperature: parseFloat(e.target.value) })}
                  className="w-1/2 px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] text-xs"
                />
                <input
                  type="number"
                  placeholder="Max Temp"
                  value={newConfig.max_temperature}
                  onChange={(e) => setNewConfig({ ...newConfig, max_temperature: parseFloat(e.target.value) })}
                  className="w-1/2 px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] text-xs"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  placeholder="Shelf Life (days)"
                  value={newConfig.default_shelf_life_days}
                  onChange={(e) => setNewConfig({ ...newConfig, default_shelf_life_days: parseInt(e.target.value) })}
                  className="w-2/3 px-3 py-2 bg-white rounded-xl border border-[#E8E6DA] text-xs"
                />
                <button
                  onClick={handleAddProduct}
                  className="w-1/3 py-2 bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
