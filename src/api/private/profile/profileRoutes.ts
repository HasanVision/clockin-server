// import { Router } from 'express';
// import { generatePresignedUrl } from './profile-img/generateProfileImagePresignedUrl';

// import { fetchUserProfilesBasic } from './fetch-basic-profile';
// import { switchProfile } from './switch-profile';
// import { fetchProfileDetails } from './fetch-full-profile-details';
// import { updateProfile } from './update-profile';
// import { updateProfileImage } from './profile-img/updateProfileImage';
// import { newEmployeeAcceptedInvitation } from './profile-employee/createNewEmployeeProfileForExistingUser';
// import verifyAuth from '../../auth/fetch-user-auth';
// import fetchAndStoreIPInfo from '../../ip/ipInfo';
// import { createSelfEmployedProfile } from './createSelfEmployedProfile';
// import { deleteSelftEmployeedProfile } from './deleteSelfEmployed';

// const ProfileRoutes = Router();

// ProfileRoutes.get('/get-user', verifyAuth);
// ProfileRoutes.get('/user-profiles', fetchUserProfilesBasic);
// ProfileRoutes.get('/profile-details', fetchAndStoreIPInfo, fetchProfileDetails);

// ProfileRoutes.post('/switch-profile', switchProfile);
// ProfileRoutes.post('/delete-profile', deleteSelftEmployeedProfile);
// ProfileRoutes.post('/create-selfemployeed-profile', createSelfEmployedProfile);
// ProfileRoutes.patch('/update', updateProfile);
// ProfileRoutes.patch('/update-image/:profileId', updateProfileImage);
// ProfileRoutes.post(
//   '/create-new-employee-profile',
//   newEmployeeAcceptedInvitation
// );

// ProfileRoutes.put('/generate-presigned-url-profile-img', generatePresignedUrl);

// export default ProfileRoutes;
