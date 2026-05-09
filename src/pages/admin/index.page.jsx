import { useState, useEffect } from 'react';
import Link from 'next/link';
import AuthGuard from '@src/components/admin/AuthGuard';
import { supabase } from '@src/lib/supabaseClient';
import styles from './styles/dashboard.module.scss';
import clsx from 'clsx';

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('projects');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this project? This action cannot be undone.',
      )
    )
      return;

    try {
      // 1. Delete project from database
      const { error: dbError } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      // 2. (Optional) Cleanup storage folder for this project
      // Note: Supabase storage delete usually requires listing files first
      // For now, we'll just update the local state
      setProjects(projects.filter((p) => p.id !== id));

      alert('Project deleted successfully');
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Error deleting project: ' + error.message);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthGuard>
      <div className={styles.root}>
        <aside className={styles.sidebar}>
          <h2 className={styles.logo}>Wass CMS</h2>
          <nav className={styles.nav}>
            <button
              className={clsx(
                styles.navItem,
                activeTab === 'overview' && styles.active,
              )}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={clsx(
                styles.navItem,
                activeTab === 'projects' && styles.active,
              )}
              onClick={() => setActiveTab('projects')}
            >
              Projects
            </button>
          </nav>
          <button onClick={handleSignOut} className={styles.logoutBtn}>
            Sign Out
          </button>
        </aside>

        <main className={styles.main}>
          <header className={styles.header}>
            <h1 className={styles.pageTitle}>
              {activeTab === 'projects'
                ? 'Project Portfolio'
                : 'Dashboard Overview'}
            </h1>
            <div style={{ display: 'flex', gap: '15px' }}>
              <Link
                href="/"
                target="_blank"
                className={clsx(styles.addBtn)}
                style={{
                  background: 'transparent',
                  border: '1px solid #333',
                  color: '#888',
                }}
              >
                View Site ↗
              </Link>
              {activeTab === 'projects' && (
                <Link href="/admin/add-project" className={styles.addBtn}>
                  <span>+</span> Create Project
                </Link>
              )}
            </div>
          </header>

          <div className={styles.content}>
            {activeTab === 'projects' && projects.length > 0 && (
                <div className={styles.projectsGrid}>
                  {projects.map((project) => (
                    <div key={project.id} className={styles.projectCard}>
                      <img
                        src={
                          project.thumbnail_image ||
                          'https://via.placeholder.com/400x250?text=No+Thumbnail'
                        }
                        alt={project.title}
                        className={styles.cardImage}
                      />
                      <div className={styles.projectActions}>
                        <Link
                          href={`/admin/edit-project/${project.slug}`}
                          className={clsx(styles.actionBtn, styles.edit)}
                          title="Edit Project"
                        >
                          ✎
                        </Link>
                        <button
                          className={clsx(styles.actionBtn, styles.delete)}
                          title="Delete Project"
                          onClick={() => handleDelete(project.id)}
                        >
                          ×
                        </button>
                      </div>
                      <div className={styles.cardContent}>
                        <h3 className={styles.cardTitle}>{project.title}</h3>
                        <div className={styles.cardMeta}>
                          <span>{project.company}</span>
                          <span>•</span>
                          <span>{project.date_year}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
            )}

            {activeTab === 'projects' && projects.length === 0 && (
                <div className={styles.emptyState}>
                  <h3>No projects found</h3>
                  <p>
                    Your portfolio is looking a bit empty. Start by adding your
                    first project.
                  </p>
                  <Link
                    href="/admin/add-project"
                    className={styles.addBtn}
                    style={{ display: 'inline-flex' }}
                  >
                    Create First Project
                  </Link>
                </div>
            )}

            {activeTab === 'overview' && (
              <div className={styles.welcomeSection}>
                <h2 style={{ fontSize: '24px', marginBottom: '15px' }}>
                  Welcome back, Wassim.
                </h2>
                <p
                  style={{
                    color: '#888',
                    maxWidth: '600px',
                    lineHeight: '1.6',
                  }}
                >
                  This is your central hub for managing your professional
                  presence. From here you can add new projects, update existing
                  ones, and manage your media assets.
                </p>
                <div
                  style={{
                    marginTop: '40px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '20px',
                  }}
                >
                  <div
                    style={{
                      background: '#161616',
                      padding: '20px',
                      borderRadius: '15px',
                      border: '1px solid #222',
                    }}
                  >
                    <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
                      {projects.length}
                    </div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      Total Projects
                    </div>
                  </div>
                  {/* More stats can be added here */}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
