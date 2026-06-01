import courseAdminApi from '../../api/courseAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function CourseFormPage() {
  return <CrudFormPage title="Khoá Học" api={courseAdminApi} backPath="/admin/courses" fields={[{ name: 'title', label: 'Title', required: true }, { name: 'description', label: 'Description', type: 'textarea' }, { name: 'thumbnail_url', label: 'Thumbnail URL' }, { name: 'price', label: 'Price', type: 'number', suffix: '₫' }, { name: 'instructor_id', label: 'Instructor ID', type: 'number' }, { name: 'category_id', label: 'Category ID', type: 'number' }, { name: 'difficulty', label: 'Difficulty', type: 'select', required: true, options: ['beginner', 'intermediate', 'advanced'].map((value) => ({ value, label: value })) }, { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published', 'hidden'].map((value) => ({ value, label: value })) }]} />;
}

export default CourseFormPage;
