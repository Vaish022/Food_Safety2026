import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProduceBatch, ProductConfig } from '../../types';
import { PlusCircle, ArrowLeft, Leaf, MapPin, Calendar, Scale, Thermometer, ShieldCheck, QrCode } from 'lucide-react';

export const AddBatchScreen: React.FC = () => {
  const { setCurrentScreen, addNewBatch, productConfigs, storageUnits } = useApp();

  const [selectedProduct, setSelectedProduct] = useState<ProductConfig>(productConfigs[0]);
  const [variety, setVariety] = useState<string>('Standard Premium');
  const [farmerName, setFarmerName] = useState<string>('Ramesh Patil');
  const [farmerFPO, setFarmerFPO] = useState<string>('Sahyadri Farmers Co-op');
  const [farmerLocation, setFarmerLocation] = useState<string>('Pimpalgaon, Nashik');
  const [quantityKg, setQuantityKg] = useState<number>(1200);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(storageUnits[0]?.id || 'unit_solar_nashik_01');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const selectedUnit = storageUnits.find(u => u.id === selectedUnitId) || storageUnits[0];

  const handleProductSelect = (id: string) => {
    const p = productConfigs.find(x => x.id === id);
    if (p) setSelectedProduct(p);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addNewBatch({
        productId: selectedProduct.id,
        produceName: selectedProduct.product_name,
        variety: variety,
        category: selectedProduct.category,
        farmerName: farmerName,
        farmerFPO: farmerFPO,
        farmerLocation: farmerLocation,
        farmCoordinates: { lat: 20.1743, lng: 73.9875 },
        harvestDate: new Date().toISOString().split('T')[0],
        storageStartTime: new Date().toISOString(),
        expectedExpiry: new Date(Date.now() + (selectedProduct.default_shelf_life_days || 14) * 24 * 3600 * 1000).toISOString().split('T')[0],
        quantityKg: Number(quantityKg),
        targetMinTemp: selectedProduct.min_temperature,
        targetMaxTemp: selectedProduct.max_temperature,
        targetMinHumidity: selectedProduct.ideal_humidity_min,
        targetMaxHumidity: selectedProduct.ideal_humidity_max,
        currentTemp: selectedUnit ? selectedUnit.currentTemp : 11.2,
        currentHumidity: selectedUnit ? selectedUnit.currentHumidity : 88,
        storageUnitId: selectedUnit ? selectedUnit.id : 'unit_solar_nashik_01',
        storageUnitName: selectedUnit ? selectedUnit.name : 'Sahyadri Solar Cold Room #1',
        powerStatus: 'SOLAR_RUNNING',
        solarBatteryPct: selectedUnit ? selectedUnit.batteryPct : 92,
        remainingBackupHours: selectedUnit ? selectedUnit.remainingBackupHours : 18.5,
        doorOpenIncidents: 0,
        transitDurationHours: 0,
        currentStage: 'Storage'
      });

      setCurrentScreen('dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-24">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="p-2 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#2D3129]">Register New Harvest Batch</h1>
            <p className="text-xs text-[#7A786E]">Create a tamper-evident digital birth certificate for fresh produce</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#E8E6DA] p-4 sm:p-6 space-y-6 shadow-xs">
        {/* Produce Selection */}
        <div>
          <label className="font-bold text-xs text-[#2D3129] block mb-2">Select Crop Type Preset</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {productConfigs.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => handleProductSelect(prod.id)}
                className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                  selectedProduct.id === prod.id
                    ? 'bg-[#EBF7EE] border-[#2D5A27] text-[#2D5A27] shadow-xs'
                    : 'bg-[#FDFCF8] border-[#E8E6DA] text-[#2D3129] hover:border-[#4A7C44]'
                }`}
              >
                <span className="text-2xl">{prod.icon}</span>
                <span className="text-xs font-bold truncate max-w-full">{prod.product_name.split(' ')[0]}</span>
                <span className="text-[10px] text-[#7A786E]">{prod.min_temperature}°–{prod.max_temperature}°C</span>
              </button>
            ))}
          </div>
        </div>

        {/* Variety & Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="font-bold text-[#2D3129] block mb-1">Variety / Cultivar</label>
            <input
              type="text"
              value={variety}
              onChange={(e) => setVariety(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>

          <div>
            <label className="font-bold text-[#2D3129] block mb-1">Batch Harvest Quantity (Kg)</label>
            <input
              type="number"
              value={quantityKg}
              onChange={(e) => setQuantityKg(parseFloat(e.target.value))}
              required
              className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>
        </div>

        {/* Farmer Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="font-bold text-[#2D3129] block mb-1">Farmer / Grower Name</label>
            <input
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>

          <div>
            <label className="font-bold text-[#2D3129] block mb-1">FPO / Cooperative</label>
            <input
              type="text"
              value={farmerFPO}
              onChange={(e) => setFarmerFPO(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>

          <div>
            <label className="font-bold text-[#2D3129] block mb-1">Farm Village / Location</label>
            <input
              type="text"
              value={farmerLocation}
              onChange={(e) => setFarmerLocation(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27]"
            />
          </div>
        </div>

        {/* Assigned Storage Chamber */}
        <div>
          <label className="font-bold text-xs text-[#2D3129] block mb-1">Initial Storage / Cold Chamber</label>
          <select
            value={selectedUnitId}
            onChange={(e) => setSelectedUnitId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#FDFCF8] rounded-xl border border-[#E8E6DA] focus:border-[#2D5A27] text-xs font-semibold"
          >
            {storageUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.type} • Current: {u.currentTemp}°C • Solar: {u.batteryPct}% battery)
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setCurrentScreen('dashboard')}
            className="px-5 py-2.5 rounded-xl bg-[#F2F1E9] hover:bg-[#E8E6DA] text-[#2D3129] text-xs font-bold transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white text-xs font-bold transition shadow-sm flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isSubmitting ? 'Registering...' : 'Register & Generate QR Passport'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
