import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2 } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Oncology",
  "Emergency Medicine",
];

const DOCTORS_BY_DEPT: Record<string, string[]> = {
  Cardiology: ["Dr. Sarah Jenkins", "Dr. Robert Chen"],
  Neurology: ["Dr. Evelyn Thorne", "Dr. Alistair Vance"],
  Pediatrics: ["Dr. Marcus Sterling", "Dr. Sophia Patel"],
  Orthopedics: ["Dr. Richard Vance", "Dr. Priya Sharma"],
  Oncology: ["Dr. Diana Prince", "Dr. Thomas Wayne"],
  "Emergency Medicine": ["Dr. Bruce Banner", "Dr. Selina Kyle"],
};

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    timeSlot: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset doctor if department changes
      ...(name === "department" ? { doctor: "" } : {}),
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Invalid phone number format";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.department) newErrors.department = "Please select a department";
    if (!formData.doctor) newErrors.doctor = "Please select a doctor";
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.timeSlot) newErrors.timeSlot = "Please select a time slot";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      department: "",
      doctor: "",
      date: "",
      timeSlot: "",
      notes: "",
    });
    setErrors({});
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Book an Appointment
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Schedule your consultation with ShriRam Hospital healthcare specialists.
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 grow">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 px-4"
                >
                  <div className="rounded-full bg-emerald-50 p-4 text-emerald-500 mb-6">
                    <CheckCircle2 className="h-16 w-16 stroke-[1.5]" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-slate-900">
                    Appointment Requested!
                  </h4>
                  <p className="text-slate-600 mt-3 max-w-md">
                    Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>.
                    Our healthcare coordinator will call you back within 15 minutes to confirm your slot with{" "}
                    <span className="font-semibold text-slate-900">{formData.doctor}</span>.
                  </p>
                  <div className="mt-8 bg-slate-50 rounded-2xl p-5 w-full text-left space-y-2 border border-slate-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Department</span>
                      <span className="font-medium text-slate-900">{formData.department}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Specialist</span>
                      <span className="font-medium text-slate-900">{formData.doctor}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Date</span>
                      <span className="font-medium text-slate-900">{formData.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Time Slot</span>
                      <span className="font-medium text-slate-900">{formData.timeSlot}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-8 w-full max-w-xs rounded-xl bg-primary py-3.5 font-medium text-white hover:bg-primary/95 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full rounded-xl border pl-11 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 transition-all ${errors.name
                              ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                              : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                            }`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full rounded-xl border pl-11 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 transition-all ${errors.phone
                              ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                              : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                            }`}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full rounded-xl border pl-11 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 transition-all ${errors.email
                            ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                            : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                          }`}
                        placeholder="john@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Medical Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Department *
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className={`w-full rounded-xl border px-4 py-3 text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all ${errors.department
                            ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                            : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                          }`}
                      >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                      {errors.department && (
                        <p className="text-xs text-red-500 mt-1">{errors.department}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Specialist Doctor *
                      </label>
                      <select
                        name="doctor"
                        value={formData.doctor}
                        onChange={handleInputChange}
                        disabled={!formData.department}
                        className={`w-full rounded-xl border px-4 py-3 text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all disabled:bg-slate-50 disabled:text-slate-400 ${errors.doctor
                            ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                            : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                          }`}
                      >
                        <option value="">
                          {!formData.department
                            ? "Select a department first"
                            : "Select Doctor"}
                        </option>
                        {formData.department &&
                          DOCTORS_BY_DEPT[formData.department].map((doc) => (
                            <option key={doc} value={doc}>
                              {doc}
                            </option>
                          ))}
                      </select>
                      {errors.doctor && (
                        <p className="text-xs text-red-500 mt-1">{errors.doctor}</p>
                      )}
                    </div>
                  </div>

                  {/* Time and Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split("T")[0]}
                          className={`w-full rounded-xl border pl-11 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 transition-all ${errors.date
                              ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                              : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                            }`}
                        />
                      </div>
                      {errors.date && (
                        <p className="text-xs text-red-500 mt-1">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Preferred Time *
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
                        <select
                          name="timeSlot"
                          value={formData.timeSlot}
                          onChange={handleInputChange}
                          className={`w-full rounded-xl border pl-11 pr-4 py-3 text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all ${errors.timeSlot
                              ? "border-red-300 focus:ring-red-200 focus:border-red-500"
                              : "border-slate-200 focus:ring-blue-100 focus:border-primary"
                            }`}
                        >
                          <option value="">Select Time Slot</option>
                          <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                          <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                          <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                          <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                          <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                          <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                        </select>
                      </div>
                      {errors.timeSlot && (
                        <p className="text-xs text-red-500 mt-1">{errors.timeSlot}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Symptoms or Special Notes (Optional)
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-primary transition-all resize-none"
                        placeholder="Briefly describe your medical concerns..."
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-3 rounded-xl border border-slate-200 font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 rounded-xl bg-primary font-medium text-white hover:bg-primary/95 transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 min-w-37.5 disabled:bg-primary/70"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Request Appointment"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
