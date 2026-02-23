"use client";
import { useState, useEffect } from "react";

interface Habit {
  id: number;
  name: string;
  icon: string;
  completed: boolean;
  streak: number;
}

const defaultHabits: Habit[] = [
  { id: 1, name: "Tomar 8 vasos de agua", icon: "💧", completed: false, streak: 0 },
  { id: 2, name: "Ejercicio 30 minutos", icon: "🏃", completed: false, streak: 0 },
  { id: 3, name: "Dormir 8 horas", icon: "😴", completed: false, streak: 0 },
  { id: 4, name: "Comer frutas y verduras", icon: "🥗", completed: false, streak: 0 },
  { id: 5, name: "Meditar 10 minutos", icon: "🧘", completed: false, streak: 0 },
];

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [newHabit, setNewHabit] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) {
      setHabits(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (id: number) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        return {
          ...habit,
          completed: !habit.completed,
          streak: !habit.completed ? habit.streak + 1 : habit.streak - 1
        };
      }
      return habit;
    }));
  };

  const addHabit = () => {
    if (newHabit.trim()) {
      const habit: Habit = {
        id: Date.now(),
        name: newHabit,
        icon: "✨",
        completed: false,
        streak: 0
      };
      setHabits([...habits, habit]);
      setNewHabit("");
      setShowForm(false);
    }
  };

  const deleteHabit = (id: number) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const progress = habits.length > 0 ? (completedCount / habits.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 p-4 md:p-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🌱 Mis Hábitos</h1>
          <p className="text-green-100">¡Construye una vida más saludable!</p>
        </div>

        {/* Progress Card */}
        <div className="bg-white/90 backdrop-blur rounded-3xl p-6 mb-6 shadow-xl">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-600 font-medium">Progreso de hoy</span>
            <span className="text-2xl font-bold text-emerald-600">{completedCount}/{habits.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-400 to-emerald-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {progress === 100 && (
            <p className="text-center mt-3 text-emerald-600 font-semibold">
              🎉 ¡Felicidades! Completaste todos tus hábitos
            </p>
          )}
        </div>

        {/* Habits List */}
        <div className="space-y-3 mb-6">
          {habits.map(habit => (
            <div 
              key={habit.id}
              className={`bg-white/90 backdrop-blur rounded-2xl p-4 shadow-lg transition-all duration-300 ${
                habit.completed ? 'scale-[0.98] opacity-80' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
                    habit.completed 
                      ? 'bg-emerald-500 shadow-lg shadow-emerald-500/30' 
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {habit.completed ? '✓' : habit.icon}
                </button>
                <div className="flex-1">
                  <p className={`font-medium ${habit.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {habit.name}
                  </p>
                  <p className="text-sm text-gray-400">
                    🔥 Racha: {habit.streak} días
                  </p>
                </div>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Habit */}
        {showForm ? (
          <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-xl">
            <input
              type="text"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addHabit()}
              placeholder="Escribe tu nuevo hábito..."
              className="w-full p-3 rounded-xl border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none mb-3 text-gray-700"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={addHabit}
                className="flex-1 bg-emerald-500 text-white py-3 rounded-xl font-semibold hover:bg-emerald-600 transition-colors"
              >
                Agregar ✨
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-4 bg-gray-200 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-white/20 backdrop-blur border-2 border-white/40 text-white py-4 rounded-2xl font-semibold hover:bg-white/30 transition-all duration-300"
          >
            + Agregar nuevo hábito
          </button>
        )}

        {/* Footer */}
        <p className="text-center text-white/60 text-sm mt-8">
          Hecho con 💚 en VibeCoding Bootcamp
        </p>
      </div>
    </div>
  );
}
