import { createClient } from "@supabase/supabase-js";
import {useEffect, useState } from "react";

export function useSupabase() {
    const [supabase, setSupabase] = useState(createClient( "https://fixdclaajatpzrptuhmr.supabase.co", "sb_publishable_4UJQYp7I7HZSRg157hJxDg_zn-cdtuv"))
    return supabase;
}