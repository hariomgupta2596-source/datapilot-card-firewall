import { createPermissions } from '@/services/permissions';
export const PROFILES={Admin_c:{label:'Admin',isDefault:true,isPublic:false,canManageTeam:true,reportsTo:null}};
const TABLE_PERMISSIONS={Admin_c:{datasets_c:{access:'Full'},analyses_c:{access:'Full'},reports_c:{access:'Full'}}};
export const {getProfileMeta,getTableAccess,getFieldAccess}=createPermissions(PROFILES,TABLE_PERMISSIONS);
