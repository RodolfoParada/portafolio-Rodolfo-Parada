 mode: subagent. Permiso de edición estrictamente denegado (edit: deny). Puede ejecutar node --test y git diff. Actúa como QA tanto en la fase de clarificación como en la validación final.


 Paso 1: [Constitución ] 
   │
   ▼
 [ Paso 2: Especificación (spec.md) ]
    │ 
   ▼
 [ Paso 3: Clarificación (QA) ] ◄── (Itera si hay ambigüedades)
    │ (Aprobación humana) 
   ▼
 [ Paso 4: Planificación (plan.md) ] 
    │ 
   ▼
 [ Paso 5: Tareas (tasks.md) ]
    │ (Aprobación humana) 
   ▼
 [ Paso 6: Implementación (T1, T2...) ] ◄── (Tests en rojo -> Código -> Verde) 
    │ 
   ▼ 
[ Paso 7: Validación Requisito a Requisito ] 
             │ 
┌────┴────┐ [Aprobado] [Cambios necesarios] ──► Regresa a Paso 6 (o Paso 2 si cambió el requisito)

