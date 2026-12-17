import "./profile.scss";

import { Box } from "@mui/material";
import { HomeProfile } from "../../components/homeProfile/homeProfile";
import { ProfileStash } from "../../components/profileStash/profileStash";
import { defaultUser, mockReviews } from "../../mocks";


export const Profile = () => {
  return (
    <Box component="div" className="profile-root">
      <HomeProfile user={defaultUser} />
      <ProfileStash
        savedMedias={defaultUser.savedMedias}
        userReviews={defaultUser.reviews}
      />
    </Box>
  );
};
