import { useUser } from './hooks/useUser';
import { useSupabase } from './hooks/useSupabase';

function App() {
  const supabase = useSupabase();
  const  {claims}  = useUser();


  return <div>
    {!claims && <button onClick={async () => {
      await supabase.auth.signInWithWeb3({
        chain: "solana",
        statement: "I confirm to come in :)",
      })
    }}>Connect your Wallet</button>}

    {claims && <button onClick={async () => {
      await supabase.auth.signOut()
    }}>Log Out</button>
    }
    {JSON.stringify(claims)}
  </div>
}

export default App
