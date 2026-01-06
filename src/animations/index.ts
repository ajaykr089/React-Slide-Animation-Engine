// Animation definitions and presets
export * from './transitions';
export * from './objects';

// Animation registry for dynamic loading
export const animationRegistry = {
  transitions: {} as Record<string, any>,
  objects: {} as Record<string, any>,
};

// Helper to register custom animations
export const registerAnimation = (
  type: 'transition' | 'object',
  name: string,
  component: any
) => {
  if (type === 'transition') {
    animationRegistry.transitions[name] = component;
  } else {
    animationRegistry.objects[name] = component;
  }
};

// Helper to get registered animation
export const getRegisteredAnimation = (
  type: 'transition' | 'object',
  name: string
) => {
  if (type === 'transition') {
    return animationRegistry.transitions[name];
  } else {
    return animationRegistry.objects[name];
  }
};
