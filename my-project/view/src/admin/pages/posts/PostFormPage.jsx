import { useEffect } from 'react';
import postAdminApi from '../../api/postAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function slugify(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function PostFormPage() {
  useEffect(() => {}, []);
  return <CrudFormPage title="Bài Viết" api={postAdminApi} backPath="/admin/posts" fields={[{ name: 'title', label: 'Title', required: true }, { name: 'slug', label: 'Slug', required: true }, { name: 'thumbnail_url', label: 'Thumbnail URL' }, { name: 'category_id', label: 'Category ID', type: 'number' }, { name: 'author_id', label: 'Author ID', type: 'number' }, { name: 'tags', label: 'Tags', type: 'select', mode: 'tags' }, { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published', 'hidden'].map((value) => ({ value, label: value })) }, { name: 'content', label: 'Content', type: 'textarea', rows: 20 }]} slugify={slugify} />;
}

export default PostFormPage;
