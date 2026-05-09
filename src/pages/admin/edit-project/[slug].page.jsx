import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import imageCompression from 'browser-image-compression';
import { supabase } from '@src/lib/supabaseClient';
import AuthGuard from '@src/components/admin/AuthGuard';
import styles from '../styles/add-project.module.scss';
import clsx from 'clsx';

export default function EditProject() {
  const router = useRouter();
  const { slug: urlSlug } = router.query;

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [activeSection, setActiveSection] = useState('details');
  const [projectId, setProjectId] = useState(null);

  // Basic Info State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    company: '',
    date: '',
    liveLink: '',
  });

  // Colors State
  const [colors, setColors] = useState({
    primary: '#000000',
    accent: '#f0f4f1',
    secondary: '#F9F9F9',
    fill: '#ebfaf8',
    menu: '#00a8c1',
    menuFont: '#f0f4f1',
    fluid: '#FF573E',
  });

  // Dynamic Arrays State
  const [descriptions, setDescriptions] = useState(['']);
  const [mediaItems, setMediaItems] = useState([]); // { file: null, src: '', tag: 'big', isRight: false }

  const fetchProjectData = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', urlSlug)
        .single();

      if (error) throw error;

      if (data) {
        setProjectId(data.id);
        setFormData({
          title: data.title || '',
          slug: data.slug || '',
          company: data.company || '',
          date: data.date_year || '',
          liveLink: data.live_link || '',
        });
        setColors(data.colors || colors);
        setDescriptions(data.description || ['']);
        setMediaItems(
          data.images?.map((img) => ({ ...img, file: null })) || [],
        );
      }
    } catch (error) {
      console.error('Error fetching project:', error);
      alert('Error fetching project data');
      router.push('/admin');
    }
  };

  useEffect(() => {
    if (urlSlug) {
      fetchProjectData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlSlug]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleColorChange = (e) => {
    const { name, value } = e.target;
    setColors((prev) => ({ ...prev, [name]: value }));
  };

  const addDescription = () => setDescriptions([...descriptions, '']);
  const updateDescription = (index, value) => {
    const newDescs = [...descriptions];
    newDescs[index] = value;
    setDescriptions(newDescs);
  };
  const removeDescription = (index) =>
    setDescriptions(descriptions.filter((_, i) => i !== index));

  const addMediaItem = () =>
    setMediaItems([
      ...mediaItems,
      { file: null, src: '', tag: 'big', isRight: false },
    ]);
  const updateMediaItem = (index, field, value) => {
    const newMedia = [...mediaItems];
    newMedia[index][field] = value;
    setMediaItems(newMedia);
  };
  const removeMediaItem = (index) =>
    setMediaItems(mediaItems.filter((_, i) => i !== index));

  const uploadAndCompress = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${formData.slug}/${fileName}`;

    let fileToUpload = file;

    if (file.type.startsWith('image/')) {
      setStatus(`Compressing ${file.name}...`);
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };
      try {
        fileToUpload = await imageCompression(file, options);
      } catch (error) {
        console.error('Compression error:', error);
      }
    }

    setStatus(`Uploading ${file.name}...`);
    const { error } = await supabase.storage
      .from('portfolio-media')
      .upload(filePath, fileToUpload);
    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);
    return publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Processing assets...');

    try {
      const finalImages = await Promise.all(
        mediaItems.map(async (item) => {
          if (item.file) {
            const publicUrl = await uploadAndCompress(item.file);
            return {
              src: publicUrl,
              tag: item.tag,
              isRight: item.isRight,
            };
          } else if (item.src) {
            return {
              src: item.src,
              tag: item.tag,
              isRight: item.isRight,
            };
          }
          return null;
        })
      );
      
      const filteredFinalImages = finalImages.filter(Boolean);

      setStatus('Updating project database...');
      const { error } = await supabase
        .from('projects')
        .update({
          title: formData.title,
          slug: formData.slug,
          date_year: formData.date,
          company: formData.company,
          live_link: formData.liveLink || null,
          colors: colors,
          description: descriptions.filter((d) => d.trim() !== ''),
          images: filteredFinalImages,
          thumbnail_image: filteredFinalImages[0]?.src || '',
        })
        .eq('id', projectId);

      if (error) throw error;

      setStatus('Project Updated Successfully!');
      setTimeout(() => router.push('/admin'), 1500);
    } catch (error) {
      console.error('Error updating project:', error);
      alert('Error updating project: ' + error.message);
      setLoading(false);
      setStatus('');
    }
  };

  return (
    <AuthGuard>
      <div className={styles.root}>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Edit: {formData.title}</h1>
            <button onClick={() => router.back()} className={styles.backBtn}>
              Cancel Changes
            </button>
          </header>

          <div className={styles.form}>
            <nav className={styles.navSidebar}>
              <button
                className={clsx(
                  styles.navItem,
                  activeSection === 'details' && styles.active,
                )}
                onClick={() => setActiveSection('details')}
              >
                Project Details
              </button>
              <button
                className={clsx(
                  styles.navItem,
                  activeSection === 'colors' && styles.active,
                )}
                onClick={() => setActiveSection('colors')}
              >
                Visual Style
              </button>
              <button
                className={clsx(
                  styles.navItem,
                  activeSection === 'media' && styles.active,
                )}
                onClick={() => setActiveSection('media')}
              >
                Media Assets
              </button>
            </nav>

            <main className={styles.contentArea}>
              {activeSection === 'details' && (
                <div className={styles.sectionCard}>
                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Basic Information</h2>
                  </div>
                  <div className={styles.inputGrid}>
                    <div className={styles.inputGroup}>
                      <label>Title</label>
                      <input
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>URL Slug</label>
                      <input
                        name="slug"
                        required
                        value={formData.slug}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>Company / Client</label>
                      <input
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>Release Year</label>
                      <input
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className={styles.inputGroup}>
                      <label>Live URL</label>
                      <input
                        name="liveLink"
                        value={formData.liveLink}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: '40px' }}>
                    <div className={styles.sectionHeader}>
                      <h2 className={styles.sectionTitle}>Project Story</h2>
                      <button
                        type="button"
                        onClick={addDescription}
                        className={styles.addBtn}
                      >
                        + Add Block
                      </button>
                    </div>
                    <div className={styles.dynamicList}>
                      {descriptions.map((desc, idx) => (
                        <div key={idx} className={styles.dynamicItem}>
                          <textarea
                            value={desc}
                            onChange={(e) =>
                              updateDescription(idx, e.target.value)
                            }
                          />
                          <button
                            type="button"
                            onClick={() => removeDescription(idx)}
                            className={styles.removeBtn}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'colors' && (
                <div className={styles.sectionCard}>
                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Global Palette</h2>
                  </div>
                  <div className={styles.colorPickerGroup}>
                    {Object.keys(colors).map((key) => (
                      <div key={key} className={styles.colorItem}>
                        <div
                          className={styles.colorPreview}
                          style={{ backgroundColor: colors[key] }}
                        >
                          <input
                            type="color"
                            name={key}
                            value={colors[key]}
                            onChange={handleColorChange}
                          />
                        </div>
                        <div className={styles.colorInfo}>
                          <span className={styles.colorLabel}>
                            {key.replace(/([A-Z])/g, ' $1')}
                          </span>
                          <input
                            type="text"
                            name={key}
                            value={colors[key]}
                            onChange={handleColorChange}
                            spellCheck={false}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'media' && (
                <div className={styles.sectionCard}>
                  <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Asset Gallery</h2>
                    <button
                      type="button"
                      onClick={addMediaItem}
                      className={styles.addBtn}
                    >
                      + Add Asset
                    </button>
                  </div>
                  <div className={styles.dynamicList}>
                    {mediaItems.map((item, idx) => (
                      <div key={idx} className={styles.mediaCard}>
                        <div className={styles.inputGroup}>
                          <label>
                            File Upload {item.src && '(Has existing)'}
                          </label>
                          <input
                            type="file"
                            accept="image/*,video/*"
                            onChange={(e) =>
                              updateMediaItem(idx, 'file', e.target.files[0])
                            }
                          />
                          {item.src && (
                            <img
                              src={item.src}
                              alt="Preview"
                              style={{
                                width: '50px',
                                height: '50px',
                                objectFit: 'cover',
                                marginTop: '5px',
                                borderRadius: '4px',
                              }}
                            />
                          )}
                        </div>
                        <div className={styles.inputGroup}>
                          <label>Grid Size</label>
                          <select
                            value={item.tag}
                            onChange={(e) =>
                              updateMediaItem(idx, 'tag', e.target.value)
                            }
                          >
                            <option value="small">Small</option>
                            <option value="medium">Medium</option>
                            <option value="big">Big</option>
                            <option value="video">Video Player</option>
                          </select>
                        </div>
                        <div className={styles.checkboxGroup}>
                          <label>Align Right</label>
                          <input
                            type="checkbox"
                            checked={item.isRight}
                            onChange={(e) =>
                              updateMediaItem(idx, 'isRight', e.target.checked)
                            }
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMediaItem(idx)}
                          className={styles.removeBtn}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>

          <footer className={styles.stickyFooter}>
            <span className={styles.status}>
              {status || 'Editing existing project'}
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading || !formData.title || !formData.slug}
              className={styles.submitBtn}
            >
              {loading ? 'Saving...' : 'Update Project'}
            </button>
          </footer>
        </div>
      </div>
    </AuthGuard>
  );
}
