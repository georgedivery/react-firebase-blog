import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminInfoPanel from "../components/admin/AdminInfoPanel";
import AddPostPanel from "../components/admin/AddPostPanel";
import MyPostsPanel from "../components/admin/MyPostsPanel";
import SiteHeader from "../components/SiteHeader";
import "react-datepicker/dist/react-datepicker.css";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, db, storage } from "../firebase";

const MAX_IMAGE_SIZE = 100 * 1024;

const adminTabs = [
  { id: "info", label: "Info" },
  { id: "add-post", label: "Add Post" },
  { id: "my-posts", label: "My Posts" },
];

function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("info");

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [posts, setPosts] = useState([]);
  const [isPostsLoading, setIsPostsLoading] = useState(true);
  const visibleTabs = user
    ? adminTabs
    : adminTabs.filter((tab) => tab.id === "info");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      const postsSnapshot = await getDocs(collection(db, "posts"));
      const postsList = postsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsList);
      setIsPostsLoading(false);
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    const currentTabIsVisible = visibleTabs.some((tab) => tab.id === activeTab);

    if (!currentTabIsVisible) {
      setActiveTab("info");
    }
  }, [activeTab, visibleTabs]);

  const handleLogin = async (event) => {
    event.preventDefault();

    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );

    setUser(userCredential.user);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const handleCreatePost = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (imageFile && imageFile.size > MAX_IMAGE_SIZE) {
      window.alert("Image must be 100 KB or smaller.");
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl = "";

      if (imageFile) {
        const imageRef = ref(
          storage,
          `blog-images/${Date.now()}-${imageFile.name}`,
        );

        await uploadBytes(imageRef, imageFile);
        imageUrl = await getDownloadURL(imageRef);
      }

      await addDoc(collection(db, "posts"), {
        title,
        excerpt,
        content,
        date: date ? date.toLocaleDateString("en-GB") : "",
        imageUrl,
      });

      const postsSnapshot = await getDocs(collection(db, "posts"));
      const postsList = postsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postsList);
      setTitle("");
      setExcerpt("");
      setContent("");
      setDate(null);
      setImageFile(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (postId) => {
    const isConfirmed = window.confirm("Delete this post?");

    if (!isConfirmed) {
      return;
    }

    await deleteDoc(doc(db, "posts", postId));

    setPosts((currentPosts) =>
      currentPosts.filter((post) => post.id !== postId),
    );
  };

  return (
    <main className="page">
      <SiteHeader />

      <header className="hero">
        <p className="eyebrow">Admin Access</p>
        <h1>Blog Admin</h1>
        <p className="intro">
          Sign in with your admin account to manage posts and publish updates.
        </p>
      </header>

      <section className="admin-layout">
        <AdminSidebar
          tabs={visibleTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <div className="admin-content">
          {activeTab === "info" ? (
            <AdminInfoPanel
              isAuthLoading={isAuthLoading}
              user={user}
              email={email}
              password={password}
              setEmail={setEmail}
              setPassword={setPassword}
              handleLogin={handleLogin}
              handleLogout={handleLogout}
            />
          ) : null}

          {activeTab === "add-post" ? (
            <AddPostPanel
              title={title}
              setTitle={setTitle}
              excerpt={excerpt}
              setExcerpt={setExcerpt}
              content={content}
              setContent={setContent}
              setImageFile={setImageFile}
              date={date}
              setDate={setDate}
              handleCreatePost={handleCreatePost}
              isSubmitting={isSubmitting}
            />
          ) : null}

          {activeTab === "my-posts" ? (
            <MyPostsPanel
              isPostsLoading={isPostsLoading}
              posts={posts}
              handleDeletePost={handleDeletePost}
            />
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default AdminPage;
