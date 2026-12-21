export type ExerciseCategory = "strength" | "cardio" | "mobility";
export type ExerciseLocation = "home" | "gym";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type TrainingGoal = "build-muscle" | "lose-weight" | "maintain";
export type ExerciseEquipment =
  | "none"
  | "stable-surface"
  | "step"
  | "dumbbells"
  | "leg-press-machine"
  | "cable-machine"
  | "stationary-bike"
  | "treadmill";
export type MovementPattern =
  | "squat"
  | "hinge"
  | "push"
  | "pull"
  | "lunge"
  | "core"
  | "locomotion"
  | "mobility";

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  movementPattern: MovementPattern;
  targetMuscles: readonly string[];
  equipment: readonly ExerciseEquipment[];
  locations: readonly ExerciseLocation[];
  experienceLevels: readonly ExperienceLevel[];
  goals: readonly TrainingGoal[];
  instructions: string;
};

export type ExercisePreferences = {
  goal: TrainingGoal;
  experience: ExperienceLevel;
  location: ExerciseLocation;
};

export const exerciseCatalog = [
  {
    id: "bodyweight-squat",
    name: "Bodyweight squat",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Stand with feet about shoulder-width apart, sit your hips back and down, then press through your feet to stand.",
  },
  {
    id: "sit-to-stand",
    name: "Chair sit-to-stand",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Sit near the front of a stable chair, lean forward slightly, stand up, then lower back with control.",
  },
  {
    id: "reverse-lunge",
    name: "Reverse lunge",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Step one foot back, bend both knees within a comfortable range, then push through the front foot to return.",
  },
  {
    id: "step-up",
    name: "Step-up",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["step"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Use a low, stable step, place one foot fully on it, press through that foot to rise, then step down with control.",
  },
  {
    id: "glute-bridge",
    name: "Glute bridge",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Glutes", "Hamstrings"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Lie on your back with knees bent, brace your midsection, lift your hips, then lower them with control.",
  },
  {
    id: "incline-push-up",
    name: "Incline push-up",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Chest", "Shoulders", "Triceps"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Place your hands on a stable elevated surface, keep your body in a straight line, lower your chest toward it, then press away.",
  },
  {
    id: "push-up",
    name: "Push-up",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Chest", "Shoulders", "Triceps"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "From a straight-body plank, bend your elbows to lower your chest, then press the floor away to return.",
  },
  {
    id: "dumbbell-goblet-squat",
    name: "Dumbbell goblet squat",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes", "Core"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Hold one dumbbell close to your chest, sit your hips down between your feet, then stand while keeping the weight close.",
  },
  {
    id: "dumbbell-romanian-deadlift",
    name: "Dumbbell Romanian deadlift",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Hamstrings", "Glutes", "Back"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold dumbbells in front of your thighs, push your hips back with a soft knee bend, then stand tall by driving your hips forward.",
  },
  {
    id: "single-arm-dumbbell-row",
    name: "Single-arm dumbbell row",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Back", "Biceps"],
    equipment: ["dumbbells", "stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Support one hand on a stable surface, keep your back steady, and draw the dumbbell toward your hip before lowering it slowly.",
  },
  {
    id: "leg-press",
    name: "Leg press",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["leg-press-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Sit with your back supported, place your feet on the platform, press it away without locking your knees, then return slowly.",
  },
  {
    id: "lat-pulldown",
    name: "Lat pulldown",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Back", "Biceps"],
    equipment: ["cable-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Sit tall, grip the bar wider than shoulder-width, pull it toward your upper chest, then guide it back up with control.",
  },
  {
    id: "dead-bug",
    name: "Dead bug",
    category: "strength",
    movementPattern: "core",
    targetMuscles: ["Core"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Lie on your back with arms raised and knees bent, slowly extend the opposite arm and leg, then switch sides.",
  },
  {
    id: "forearm-plank",
    name: "Forearm plank",
    category: "strength",
    movementPattern: "core",
    targetMuscles: ["Core", "Shoulders"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Rest on your forearms and toes, keep your body aligned, and brace your midsection while breathing steadily.",
  },
  {
    id: "brisk-walk",
    name: "Brisk walk",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Walk at a purposeful pace on a clear, comfortable route, adjusting speed to suit your ability.",
  },
  {
    id: "march-in-place",
    name: "March in place",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Stand tall and alternate lifting your knees at a steady pace, using a nearby stable support if needed.",
  },
  {
    id: "jumping-jacks",
    name: "Jumping jacks",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs", "Shoulders"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Jump your feet apart as you raise your arms, then return to the start; use a step-out version to reduce impact.",
  },
  {
    id: "stationary-bike",
    name: "Stationary bike",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs"],
    equipment: ["stationary-bike"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Adjust the seat so your knee stays slightly bent at the bottom of each pedal stroke, then cycle at a steady pace.",
  },
  {
    id: "treadmill-walk",
    name: "Treadmill walk",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs"],
    equipment: ["treadmill"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Walk at a comfortable, steady pace on the treadmill and use the handrails only for balance when needed.",
  },
  {
    id: "cat-cow",
    name: "Cat-cow",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Back", "Core"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "On hands and knees, gently round your back, then let your chest open as you move through a comfortable range.",
  },
  {
    id: "standing-hip-flexor-stretch",
    name: "Standing hip-flexor stretch",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Hip flexors"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Take a small staggered stance, gently shift your hips forward until you feel a light stretch, then switch sides.",
  },
  {
    id: "standing-hamstring-stretch",
    name: "Standing hamstring stretch",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Hamstrings"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Rest one heel on a low, stable surface, keep your back long, hinge forward slightly, then switch sides.",
  },
] as const satisfies readonly Exercise[];

export function getEligibleExercises({
  goal,
  experience,
  location,
}: ExercisePreferences) {
  return exerciseCatalog.filter(
    (exercise) =>
      exercise.goals.some((tag) => tag === goal) &&
      exercise.experienceLevels.some((level) => level === experience) &&
      exercise.locations.some((exerciseLocation) => exerciseLocation === location),
  );
}
