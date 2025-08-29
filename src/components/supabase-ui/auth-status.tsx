import { createClient } from "../../../utils/supabase/server";
import { LogoutButton } from "./logout-button";
import {SignUpSignInButtons} from "./signup-signin-btns";

export async function AuthStatusBasedButtons() {
  
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  return user ? (
    <div className="cursor-pointer">
    <LogoutButton />
    </div>
  ) : (
    <>
      <SignUpSignInButtons/>
    </>
  );
}
