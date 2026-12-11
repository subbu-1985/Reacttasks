import './App.css';
import PostCard from './PostCard';

function App() {
  return (
    <main className="instagram-app">
      <PostCard
        username="wanderlust"
        profileImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLYof11yFKvQ4i6Wrk3BfpUZF1KgO5Z0zTpHJi-S9s2vPKwTBbIHq14a8R0DHVJGvo6j23OupGBgAeE_8Sk8dPprRFGMlxO9mUbWqxQRCMrg&s=10"
        postImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2REGxhOAtvh14SbOXM2cJYDRMDwMuh0TCRRd_oGWoemwSfvbmD5SGlu8&s=10"
        caption="Chasing sunsets and collecting moments ✨"
      />
    </main>
  );
}

export default App;
