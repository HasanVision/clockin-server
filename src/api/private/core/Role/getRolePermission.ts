// import{ prisma} from '@prisma/db';

// export type RolePermissionKey = `${string}:${string}`;

// export async function preloadRolePermissions() {
//   const all = await prisma.rolePermission.findMany({
//     include: {
//       role: true,
//       permission: true,
//     },
//   });

//   const map = new Map<RolePermissionKey, (typeof all)[number]>();

//   for (const rp of all) {
//     const key = `${rp.role.name}:${rp.permission.name}` as RolePermissionKey;
//     map.set(key, rp);
//   }

//   return map;
// }
