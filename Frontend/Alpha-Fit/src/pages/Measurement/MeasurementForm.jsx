import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
  { label: "Prefer not to say", value: "prefer_not_to_say" },
];

const ACTIVITY_OPTIONS = [
  { label: "Sedentary", value: "sedentary" },
  { label: "Light", value: "light" },
  { label: "Moderate", value: "moderate" },
  { label: "Active", value: "active" },
  { label: "Very Active", value: "very_active" },
];

const GOAL_OPTIONS = [
  { label: "Lose Weight", value: "lose" },
  { label: "Maintain Weight", value: "maintain" },
  { label: "Gain Weight", value: "gain" },
];

const DIET_OPTIONS = [
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Non-Vegetarian", value: "non-vegetarian" },
  { label: "Vegan", value: "vegan" },
  { label: "Eggetarian", value: "eggetarian" },
];

export default function MeasurementForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: "",
    height: "",
    heightUnit: "cm",
    weight: "",
    weightUnit: "kg",
    gender: "",
    activityLevel: "",
    goal: "",
    dietaryPreferences: "",
  });
  const [error, setError] = useState("");

  const blockBadKeys = (e) => {
    if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const bmi = useMemo(() => {
    let h = parseFloat(formData.height || "0");
    let w = parseFloat(formData.weight || "0");

    // Convert inches to cm if needed
    if (formData.heightUnit === "in") h = h * 2.54;
    if (formData.weightUnit === "lb") w = w * 0.453592;

    if (!h || !w) return "-";
    return (w / (h / 100) ** 2).toFixed(1);
  }, [
    formData.height,
    formData.heightUnit,
    formData.weight,
    formData.weightUnit,
  ]);

  const filledCount = [
    formData.age,
    formData.height,
    formData.weight,
    formData.gender,
    formData.activityLevel,
    formData.goal,
    formData.dietaryPreferences,
  ].filter(Boolean).length;

  const progressPct = Math.round((filledCount / 7) * 100);

  // Gradient colors based on percentage
  const progressColor =
    progressPct < 40
      ? "from-red-400 to-red-600"
      : progressPct < 70
      ? "from-yellow-400 to-yellow-600"
      : "from-green-400 to-green-600";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    let heightCm = parseFloat(formData.height);
    let weightKg = parseFloat(formData.weight);

    // Convert if needed
    if (formData.heightUnit === "in") heightCm = heightCm * 2.54;
    if (formData.weightUnit === "lb") weightKg = weightKg * 0.453592;

    // Validation
    if (formData.age < 10 || formData.age > 120) {
      return setError("Age must be 10-120 years");
    }

    if (formData.heightUnit === "cm" && (heightCm < 50 || heightCm > 250)) {
      return setError("Height must be between 50-250 cm");
    }
    if (formData.heightUnit === "in" && (heightCm < 50 || heightCm > 250)) {
      return setError("Height must be between ~19.7-98.4 inches");
    }

    if (formData.weightUnit === "kg" && (weightKg < 20 || weightKg > 200)) {
      return setError("Weight must be between 20-200 kg");
    }
    if (formData.weightUnit === "lb" && (weightKg < 20 || weightKg > 200)) {
      return setError("Weight must be between ~44-440 lbs");
    }

    if (!formData.gender) 
      return setError("Please select a gender");

    if (!formData.activityLevel)
      return setError("Please select activity level");

    if (!formData.goal) 
      return setError("Please select goal");

    if (!formData.dietaryPreferences)
      return setError("Please select dietary preference");

    const dataToSend = {
    ...formData,
    height: heightCm,      // converted value
    weight: weightKg,      // converted value
  };

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8000/api/measurements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        toast.success("Account created successfully!");
        setTimeout(() => navigate("/"), 1000);
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.message || "Failed to save measurement");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-cyan-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl shadow-xl p-8 md:p-12 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Fitness Profile
            </h2>
            <p className="text-gray-700">
              Complete details to personalize fitness plans
            </p>
          </div>
          <div className="w-full md:w-64">
            <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
              <span>Profile completeness</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${progressColor} transition-all duration-500`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-baseline">
          <label className="md:col-span-1 font-semibold text-gray-800">
            Age
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            onKeyDown={blockBadKeys}
            min={10}
            max={120}
            placeholder="e.g., 24"
            className="md:col-span-2 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <label className="md:col-span-1 font-semibold text-gray-800">
            Height
          </label>
          <div className="md:col-span-2 flex gap-3">
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              onKeyDown={blockBadKeys}
              min={10}
              max={250}
              placeholder="e.g., 175"
              className="flex-1 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
            <select
              name="heightUnit"
              value={formData.heightUnit}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 outline-none focus:ring-2 focus:ring-pink-400"
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>

          <label className="md:col-span-1 font-semibold text-gray-800">
            Weight
          </label>
          <div className="md:col-span-2 flex gap-3">
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              onKeyDown={blockBadKeys}
              min={10}
              max={500}
              placeholder="e.g., 70"
              className="flex-1 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
              required
            />
            <select
              name="weightUnit"
              value={formData.weightUnit}
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-3 outline-none focus:ring-2 focus:ring-pink-400"
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>

          <label className="md:col-span-1 font-semibold text-gray-800">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
            required
          >
            <option value="">Select Gender</option>
            {GENDER_OPTIONS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>

          <label className="md:col-span-1 font-semibold text-gray-800">
            Activity Level
          </label>
          <select
            name="activityLevel"
            value={formData.activityLevel}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
            required
          >
            <option value="">Select Activity Level</option>
            {ACTIVITY_OPTIONS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>

          <label className="md:col-span-1 font-semibold text-gray-800">
            Goal
          </label>
          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
            required
          >
            <option value="">Select Goal</option>
            {GOAL_OPTIONS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>

          <label className="md:col-span-1 font-semibold text-gray-800">
            Dietary Preference
          </label>
          <select
            name="dietaryPreferences"
            value={formData.dietaryPreferences}
            onChange={handleChange}
            className="md:col-span-2 rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-pink-400"
            required
          >
            <option value="">Select Dietary Preference</option>
            {DIET_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>

          {/* BMI Preview */}
          <label className="md:col-span-1 font-semibold text-gray-800">
            BMI Preview
          </label>
          <div className="md:col-span-2 rounded-xl border border-gray-200 bg-white/30 p-3 text-gray-700">
            <p>
              BMI: <span className="font-semibold">{bmi}</span>
            </p>
            <p className="text-xs text-gray-500">
              BMI is an estimate; athletes may have higher values.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="md:col-span-3 rounded-xl border border-red-300 bg-red-50 text-red-700 p-3">
              {error}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 rounded-full shadow-lg hover:shadow-xl transition"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}
