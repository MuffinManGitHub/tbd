export type ExerciseCategory = "strength" | "cardio" | "mobility";
export type ExerciseLocation = "home" | "gym";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type TrainingGoal = "build-muscle" | "lose-weight" | "maintain";
export type ExerciseEquipment =
  | "none"
  | "stable-surface"
  | "step"
  | "dumbbells"
  | "barbell"
  | "pull-up-bar"
  | "leg-press-machine"
  | "leg-extension-machine"
  | "leg-curl-machine"
  | "cable-machine"
  | "stationary-bike"
  | "treadmill";
export type MovementPattern =
  | "squat"
  | "hinge"
  | "push"
  | "pull"
  | "carry"
  | "lunge"
  | "calf"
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
    id: "wall-sit",
    name: "Wall sit",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Lean your back against a clear wall and slide down to a comfortable knee bend, keeping your feet flat.",
  },
  {
    id: "split-squat",
    name: "Split squat",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Stand in a staggered stance, lower your hips between your feet within a comfortable range, then press through both feet to rise.",
  },
  {
    id: "barbell-back-squat",
    name: "Barbell back squat",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes", "Core"],
    equipment: ["barbell"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "With the bar secured across your upper back, brace your torso, squat to a comfortable depth, then stand while keeping the bar balanced. Use rack safety arms.",
  },
  {
    id: "bulgarian-split-squat",
    name: "Dumbbell Bulgarian split squat",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["dumbbells", "stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Place your back foot on a stable low surface, lower into a split squat with control, then press through your front foot and switch sides.",
  },
  {
    id: "supported-split-squat",
    name: "Supported split squat",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Stand in a staggered stance beside a stable support, hold it lightly for balance, lower within a comfortable range, then rise and switch sides.",
  },
  {
    id: "lateral-lunge",
    name: "Lateral lunge",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes", "Adductors"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Step out to one side, bend that knee while keeping the other leg long, then push through the bent leg to return and switch sides.",
  },
  {
    id: "single-leg-romanian-deadlift",
    name: "Single-leg Romanian deadlift",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Hamstrings", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Balance on one foot, hinge at the hips as the free leg reaches behind you, then stand tall with control and switch sides.",
  },
  {
    id: "dumbbell-walking-lunge",
    name: "Dumbbell walking lunge",
    category: "strength",
    movementPattern: "lunge",
    targetMuscles: ["Quads", "Glutes"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold light dumbbells at your sides, step forward into a controlled lunge, push through the front foot to continue, and alternate legs.",
  },
  {
    id: "single-leg-calf-raise",
    name: "Single-leg calf raise",
    category: "strength",
    movementPattern: "calf",
    targetMuscles: ["Calves"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand near a stable support, rise onto the ball of one foot, lower your heel slowly, and switch sides.",
  },
  {
    id: "pistol-squat-to-box",
    name: "Pistol squat to box",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes", "Core"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand in front of a stable box or chair, extend one leg, sit back under control to lightly touch the surface, then stand and switch sides.",
  },
  {
    id: "barbell-front-squat",
    name: "Barbell front squat",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads", "Glutes", "Core"],
    equipment: ["barbell"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "With the bar secured across the front of your shoulders, brace your torso, squat to a comfortable depth, then stand tall. Use rack safety arms.",
  },
  {
    id: "barbell-romanian-deadlift",
    name: "Barbell Romanian deadlift",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Hamstrings", "Glutes", "Back"],
    equipment: ["barbell"],
    locations: ["gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold the bar in front of your thighs, brace and push your hips back with a soft knee bend, then stand by driving your hips forward.",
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
    id: "single-leg-glute-bridge",
    name: "Single-leg glute bridge",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Glutes", "Hamstrings"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Lie on your back with knees bent, lift one foot, press through the other heel to raise your hips, then lower with control and switch sides.",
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
    id: "pike-push-up",
    name: "Pike push-up",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Shoulders", "Triceps"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "From a pike position with hips raised, bend your elbows to lower your head toward the floor, then press back up with control.",
  },
  {
    id: "dumbbell-floor-press",
    name: "Dumbbell floor press",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Chest", "Shoulders", "Triceps"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Lie on your back with knees bent and dumbbells above your chest, lower until your upper arms gently touch the floor, then press up.",
  },
  {
    id: "dumbbell-overhead-press",
    name: "Dumbbell overhead press",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Shoulders", "Triceps"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand or sit tall with dumbbells near shoulder height, press them overhead without arching your back, then lower slowly.",
  },
  {
    id: "dumbbell-lateral-raise",
    name: "Dumbbell lateral raise",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Shoulders"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold light dumbbells at your sides, raise your arms out to about shoulder height with a soft elbow bend, then lower slowly.",
  },
  {
    id: "dumbbell-biceps-curl",
    name: "Dumbbell biceps curl",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Biceps"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand tall with a dumbbell in each hand, curl the weights toward your shoulders without swinging, then lower them slowly.",
  },
  {
    id: "dumbbell-triceps-extension",
    name: "Dumbbell triceps extension",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Triceps"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold one light dumbbell overhead with both hands, bend your elbows to lower it behind your head, then straighten your arms with control.",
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
    id: "barbell-deadlift",
    name: "Barbell deadlift",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Hamstrings", "Glutes", "Back"],
    equipment: ["barbell"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "With the bar over mid-foot, brace and hinge to grip it, then stand with the bar close to your legs; lower it with control and use a load you can manage.",
  },
  {
    id: "barbell-hip-thrust",
    name: "Barbell hip thrust",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Glutes", "Hamstrings"],
    equipment: ["barbell", "stable-surface"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "With your upper back supported on a stable bench and the bar padded across your hips, drive through your feet to lift your hips, then lower slowly.",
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
    id: "pull-up",
    name: "Pull-up",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Back", "Biceps"],
    equipment: ["pull-up-bar"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hang from a secure bar with hands just wider than shoulder-width, pull your chest toward the bar, then lower with control.",
  },
  {
    id: "renegade-row",
    name: "Dumbbell renegade row",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Back", "Biceps", "Core"],
    equipment: ["dumbbells"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Hold a high plank with hands on stable dumbbells, row one weight toward your hip while keeping your torso steady, then alternate.",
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
    id: "leg-extension",
    name: "Leg extension",
    category: "strength",
    movementPattern: "squat",
    targetMuscles: ["Quads"],
    equipment: ["leg-extension-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Sit with your back supported and knees aligned with the machine pivot, extend your legs smoothly, then lower the weight with control.",
  },
  {
    id: "seated-leg-curl",
    name: "Seated leg curl",
    category: "strength",
    movementPattern: "hinge",
    targetMuscles: ["Hamstrings"],
    equipment: ["leg-curl-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Sit with the machine pads adjusted comfortably, curl your heels down and back, then return the weight slowly.",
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
    id: "seated-cable-row",
    name: "Seated cable row",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Back", "Biceps"],
    equipment: ["cable-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Sit tall at the cable station, draw the handle toward your midsection while keeping your torso steady, then extend your arms slowly.",
  },
  {
    id: "cable-chest-press",
    name: "Cable chest press",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Chest", "Shoulders", "Triceps"],
    equipment: ["cable-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand between the cable handles in a stable stance, press them forward from chest height, then return slowly without twisting.",
  },
  {
    id: "cable-face-pull",
    name: "Cable face pull",
    category: "strength",
    movementPattern: "pull",
    targetMuscles: ["Shoulders", "Upper back"],
    equipment: ["cable-machine"],
    locations: ["gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Set the cable around face height, pull the rope toward your face with elbows out, then extend your arms with control.",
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
    id: "hollow-body-hold",
    name: "Hollow-body hold",
    category: "strength",
    movementPattern: "core",
    targetMuscles: ["Core"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Lie on your back, brace your core, and lift your shoulders and legs slightly; keep your lower back comfortably grounded and shorten the hold if your form changes.",
  },
  {
    id: "barbell-bench-press",
    name: "Barbell bench press",
    category: "strength",
    movementPattern: "push",
    targetMuscles: ["Chest", "Shoulders", "Triceps"],
    equipment: ["barbell", "stable-surface"],
    locations: ["gym"],
    experienceLevels: ["advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Lie on a stable bench, lower the bar toward mid-chest with wrists stacked, then press up smoothly. Use safety arms or a spotter.",
  },
  {
    id: "side-plank",
    name: "Side plank",
    category: "strength",
    movementPattern: "core",
    targetMuscles: ["Core", "Shoulders"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Lie on your side with your elbow under your shoulder, lift your hips into a straight line, and hold while breathing steadily.",
  },
  {
    id: "bird-dog",
    name: "Bird dog",
    category: "strength",
    movementPattern: "core",
    targetMuscles: ["Core", "Back", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "On hands and knees, extend one arm and the opposite leg without letting your hips rotate, then switch sides.",
  },
  {
    id: "standing-calf-raise",
    name: "Standing calf raise",
    category: "strength",
    movementPattern: "calf",
    targetMuscles: ["Calves"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "maintain"],
    instructions:
      "Stand tall near a stable support, rise onto the balls of your feet, then lower your heels slowly.",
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
    id: "treadmill-jog",
    name: "Treadmill jog",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs"],
    equipment: ["treadmill"],
    locations: ["gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Set a comfortable pace before jogging, keep your stride relaxed, and slow to a walk if you need a break.",
  },
  {
    id: "step-jacks",
    name: "Step jacks",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs", "Shoulders"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Step one foot out at a time as you raise your arms, then step back in and continue at a steady pace.",
  },
  {
    id: "shadow-boxing",
    name: "Shadow boxing",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Shoulders", "Arms", "Core"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Stand with a comfortable stance and alternate relaxed punches into the air, keeping movements controlled and shoulders comfortable.",
  },
  {
    id: "mountain-climber",
    name: "Mountain climber",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Core", "Shoulders", "Legs"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["intermediate", "advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "From a straight-arm plank, alternate bringing each knee forward at a controlled pace while keeping your torso steady.",
  },
  {
    id: "burpee",
    name: "Burpee",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs", "Chest", "Core"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Squat down, place your hands on the floor, step or jump to a plank, return your feet, then stand; add a jump only if comfortable.",
  },
  {
    id: "skater-hop",
    name: "Skater hop",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Legs", "Glutes"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Hop laterally from one foot to the other, landing softly with control; reduce the distance or step side to side as needed.",
  },
  {
    id: "box-jump",
    name: "Box jump",
    category: "cardio",
    movementPattern: "locomotion",
    targetMuscles: ["Quads", "Glutes", "Calves"],
    equipment: ["step"],
    locations: ["home", "gym"],
    experienceLevels: ["advanced"],
    goals: ["lose-weight", "maintain"],
    instructions:
      "Use a low, stable box with clear space around it, jump up and land softly with both feet, then step down carefully.",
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
  {
    id: "open-book-rotation",
    name: "Open-book rotation",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Upper back", "Chest"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Lie on your side with knees comfortably bent, reach your top arm across and then open it toward the floor behind you, switching sides.",
  },
  {
    id: "wall-slide",
    name: "Wall slide",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Shoulders", "Upper back"],
    equipment: ["stable-surface"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "Stand facing or leaning against a wall, slide your arms upward only as far as comfortable, then lower them slowly.",
  },
  {
    id: "ankle-rock",
    name: "Ankle rock",
    category: "mobility",
    movementPattern: "mobility",
    targetMuscles: ["Calves", "Ankles"],
    equipment: ["none"],
    locations: ["home", "gym"],
    experienceLevels: ["beginner", "intermediate", "advanced"],
    goals: ["build-muscle", "lose-weight", "maintain"],
    instructions:
      "In a staggered stance, keep the front heel down and gently move your knee forward over your toes, then switch sides.",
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
