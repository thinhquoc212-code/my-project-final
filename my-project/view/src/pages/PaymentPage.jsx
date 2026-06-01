import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import courseApi from '../api/courseApi';
import paymentApi from '../api/paymentApi';
import voucherApi from '../api/voucherApi';
import styles from './PaymentPage.module.css';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(price || 0));
}

function PaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherResult, setVoucherResult] = useState(null);
  const [isCheckingVoucher, setIsCheckingVoucher] = useState(false);
  const [formData, setFormData] = useState({
    payment_method: 'Thẻ Tín Dụng',
    card_number: '',
    card_name: '',
    expiry: '',
    cvv: '',
  });

  useEffect(() => {
    let ignore = false;

    async function fetchCourse() {
      setIsLoading(true);

      try {
        const response = await courseApi.getDetail(id);
        const data = response.data.data;

        if (ignore) return;

        if (Number(data.course.is_free) === 1 || data.hasAccess) {
          toast('Bạn đã có quyền truy cập khoá học này');
          navigate(`/courses/${id}`, { replace: true });
          return;
        }

        setCourse(data.course);
      } catch (error) {
        console.error('Cannot fetch payment course:', error);
        toast.error('Không tìm thấy khoá học');
        navigate('/courses', { replace: true });
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchCourse();

    return () => {
      ignore = true;
    };
  }, [id, navigate]);

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  async function handlePayment(event) {
    event.preventDefault();
    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const response = await paymentApi.create({
        course_id: id,
        payment_method: formData.payment_method,
        card_number: formData.card_number || 'demo-card',
        voucher_code: voucherResult?.voucher?.code || '',
      });
      setSuccessData(response.data.data);
      setIsSuccess(true);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Không thể thanh toán');
    } finally {
      setIsProcessing(false);
    }
  }

  async function applyVoucher() {
    if (!voucherCode.trim()) {
      toast.error('Vui lòng nhập mã giảm giá');
      return;
    }

    setIsCheckingVoucher(true);
    try {
      const response = await voucherApi.validate({
        code: voucherCode,
        course_id: id,
      });
      setVoucherResult(response.data.data);
      toast.success('Áp dụng mã giảm giá thành công');
    } catch (error) {
      setVoucherResult(null);
      toast.error(error.response?.data?.error || 'Mã giảm giá không hợp lệ');
    } finally {
      setIsCheckingVoucher(false);
    }
  }

  if (isLoading) {
    return (
      <main className={styles.page}>
        <div className={styles.skeleton} />
      </main>
    );
  }

  if (!course) {
    return null;
  }

  const discountAmount = Number(voucherResult?.discount_amount || 0);
  const finalPrice = Math.max(0, Number(course.price || 0) - discountAmount);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1>Thanh Toán</h1>
        <div className={styles.grid}>
          <form className={styles.formCard} onSubmit={handlePayment}>
            <section>
              <h2>Phương Thức Thanh Toán</h2>
              <div className={styles.methods}>
                {['Thẻ Tín Dụng', 'Chuyển Khoản', 'Ví Điện Tử'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    className={formData.payment_method === method ? styles.activeMethod : ''}
                    onClick={() => updateField('payment_method', method)}
                  >
                    {method === 'Thẻ Tín Dụng' ? '💳' : method === 'Chuyển Khoản' ? '🏦' : '📱'} {method}
                  </button>
                ))}
              </div>
            </section>

            <div className={styles.divider} />

            <section>
              <h2>Thông Tin Thanh Toán</h2>
              <p className={styles.demoNote}>⚠ Demo mode: Nhập bất kỳ thông tin gì để thanh toán thành công</p>
              <div className={styles.inputGrid}>
                <label>
                  Tên chủ thẻ / Tên tài khoản
                  <input
                    value={formData.card_name}
                    onChange={(event) => updateField('card_name', event.target.value)}
                    placeholder="Nguyễn Văn A"
                  />
                </label>
                <label>
                  Số thẻ / Số tài khoản
                  <input
                    value={formData.card_number}
                    onChange={(event) => updateField('card_number', event.target.value)}
                    placeholder="1234 5678 9012 3456"
                  />
                </label>
                <label>
                  Ngày hết hạn
                  <input
                    value={formData.expiry}
                    onChange={(event) => updateField('expiry', event.target.value)}
                    placeholder="12/28"
                  />
                </label>
                <label>
                  CVV / Mã OTP
                  <input
                    value={formData.cvv}
                    onChange={(event) => updateField('cvv', event.target.value)}
                    placeholder="123"
                  />
                </label>
              </div>
            </section>

            <div className={styles.divider} />

            <button type="submit" className={styles.payButton} disabled={isProcessing}>
              {isProcessing ? 'ĐANG XỬ LÝ...' : 'XÁC NHẬN THANH TOÁN'}
            </button>
            <small>🔒 Thông tin được bảo mật • Hoàn tiền trong 14 ngày</small>
          </form>

          <aside className={styles.summary}>
            <h2>Tóm Tắt Đơn Hàng</h2>
            <div className={styles.courseRow}>
              <img src={course.thumbnail_url} alt={course.title} />
              <div>
                <strong>{course.title}</strong>
                <span>{course.instructor}</span>
                <em>{course.difficulty}</em>
              </div>
            </div>
            <div className={styles.orderRows}>
              <p><span>Khoá học</span><b>{formatPrice(course.price)}</b></p>
              <div className={styles.voucherBox}>
                <label htmlFor="voucher">Mã giảm giá</label>
                <div>
                  <input
                    id="voucher"
                    value={voucherCode}
                    onChange={(event) => setVoucherCode(event.target.value)}
                    placeholder="VD: LOL20"
                  />
                  <button type="button" onClick={applyVoucher} disabled={isCheckingVoucher}>
                    {isCheckingVoucher ? '...' : 'Áp dụng'}
                  </button>
                </div>
                {voucherResult && <small>Đã giảm {formatPrice(discountAmount)}</small>}
              </div>
              {discountAmount > 0 && <p><span>Giảm giá</span><b>-{formatPrice(discountAmount)}</b></p>}
              <p><span>Thuế (0%)</span><b>0₫</b></p>
              <p className={styles.total}><span>Tổng cộng</span><b>{formatPrice(finalPrice)}</b></p>
            </div>
            <ul>
              <li>✓ Truy cập vĩnh viễn</li>
              <li>✓ Học mọi lúc mọi nơi</li>
              <li>✓ Cập nhật miễn phí</li>
            </ul>
          </aside>
        </div>
      </div>

      {isSuccess && (
        <div className={styles.modalOverlay}>
          <div className={styles.successModal}>
            <span>✓</span>
            <h2>Thanh Toán Thành Công!</h2>
            <p>Bạn đã mở khoá khoá học {course.title}</p>
            <div>
              <p><strong>Khoá học:</strong> {course.title}</p>
              <p><strong>Mã đơn:</strong> {successData?.order_code || 'Đang cập nhật'}</p>
              <p><strong>Số tiền:</strong> {formatPrice(successData?.final_price ?? finalPrice)}</p>
              <p><strong>Thời gian:</strong> {new Date().toLocaleString('vi-VN')}</p>
            </div>
            <button type="button" onClick={() => navigate(`/courses/${id}`)}>
              Bắt Đầu Học Ngay →
            </button>
            <button type="button" className={styles.secondaryButton} onClick={() => navigate('/courses')}>
              Quay Về Danh Sách
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default PaymentPage;
