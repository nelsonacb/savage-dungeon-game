import { EnemyEntity, PlayerEntity } from '@/shared/types/game';

interface SystemParams {
  entities: Record<string, any>;
  time: number; // <- es un número, no un objeto
}

export const EnemyAISystem = ({ entities, time }: SystemParams) => {
  const player = Object.values(entities).find(
    (e: any) => e.type === 'player',
  ) as PlayerEntity | undefined;

  const enemies = Object.values(entities).filter(
    (e: any) => e.type === 'enemy',
  ) as EnemyEntity[];

  if (!player) return entities;

  // time suele ser el timestamp actual; para un delta real usa el frame callback
  // Aquí asumimos que el motor ya te pasa un delta, pero si no, puedes calcularlo
  // con una referencia externa. Por simplicidad usamos un delta fijo de ~16ms.
  const deltaTime = 16 / 1000; // segundos

  enemies.forEach((enemy) => {
    const dx = player.position[0] - enemy.position[0];
    const dy = player.position[1] - enemy.position[1];
    const distance = Math.sqrt(dx * dx + dy * dy);

    let newState: EnemyEntity['aiState'] = 'idle';

    if (distance < enemy.detectionRange) {
      newState = 'chase';
    }

    // Crear una nueva posición en lugar de mutar la existente
    let newPosition: [number, number] = [...enemy.position];

    if (newState === 'chase') {
      const angle = Math.atan2(dy, dx);
      newPosition[0] += Math.cos(angle) * enemy.speed * deltaTime;
      newPosition[1] += Math.sin(angle) * enemy.speed * deltaTime;
    }

    // Actualizar la entidad en el diccionario
    entities[enemy.id] = {
      ...enemy,
      position: newPosition,
      aiState: newState,
    };
  });

  return entities;
};
