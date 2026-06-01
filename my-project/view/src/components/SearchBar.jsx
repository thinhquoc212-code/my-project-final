import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import championApi from '../api/championApi';
import styles from './SearchBar.module.css';

const tierClasses = {
  S: styles.tierS,
  A: styles.tierA,
  B: styles.tierB,
  C: styles.tierC,
};

function createChampionSlug(name) {
  return encodeURIComponent(
    String(name || '')
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/'/g, ''),
  );
}

function SearchIcon({ off = false }) {
  if (off) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15.5 15.5 21 21" />
        <path d="m3 3 18 18" />
        <path d="M10.5 5.2a6.4 6.4 0 0 1 6.3 7.7" />
        <path d="M13 16.3A6.4 6.4 0 0 1 5.2 8.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4.5 4.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function LoadingRows() {
  return (
    <div className={styles.loadingRows} aria-label="Đang tìm kiếm">
      {[0, 1, 2].map((row) => (
        <div className={styles.skeletonRow} key={row}>
          <span />
          <div>
            <b />
            <i />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className={styles.emptyState}>
      <SearchIcon off />
      <p>{message || 'Không tìm thấy tướng nào'}</p>
      <small>Thử tìm: Jinx, Thresh, Ahri...</small>
    </div>
  );
}

function ResultItem({ champion, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={`${styles.resultItem} ${isActive ? styles.activeResult : ''}`}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onSelect(champion)}
    >
      <img
        src={champion.image_url}
        alt={champion.name}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg';
        }}
      />
      <span className={styles.resultContent}>
        <span className={styles.resultTopLine}>
          <strong>{champion.name}</strong>
          <em>{champion.lane}</em>
        </span>
        <span className={styles.resultBottomLine}>
          <small>{champion.title}</small>
          <b className={tierClasses[champion.tier] || ''}>{champion.tier}</b>
        </span>
      </span>
    </button>
  );
}

function SearchBar({
  size = 'large',
  placeholder = 'Tìm tướng...',
  onSelectChampion,
  autoFocus = false,
}) {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [errorMsg, setErrorMsg] = useState('');

  async function runSearch(rawKeyword, shouldOpen = true) {
    const trimmedKeyword = rawKeyword.trim();

    if (trimmedKeyword.length < 2) {
      setResults([]);
      setErrorMsg('');
      setIsOpen(false);
      setActiveIndex(-1);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const data = await championApi.search(trimmedKeyword);
      setResults(data);
      setActiveIndex(-1);
      setIsOpen(shouldOpen);

      if (data.length === 0) {
        setErrorMsg('Không tìm thấy tướng nào');
      }
    } catch (error) {
      console.error('Cannot search champions:', error);
      setResults([]);
      setErrorMsg('Có lỗi xảy ra, thử lại');
      setIsOpen(true);
      setActiveIndex(-1);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (keyword.trim().length < 2) {
      setResults([]);
      setErrorMsg('');
      setIsOpen(false);
      setActiveIndex(-1);
      return undefined;
    }

    debounceRef.current = setTimeout(() => {
      runSearch(keyword);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [keyword]);

  useEffect(() => {
    function handleDocumentMouseDown(event) {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleDocumentMouseDown);

    return () => {
      document.removeEventListener('mousedown', handleDocumentMouseDown);
    };
  }, []);

  function clearSearch() {
    setKeyword('');
    setResults([]);
    setErrorMsg('');
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function selectChampion(champion) {
    onSelectChampion?.(champion);
    setKeyword('');
    setResults([]);
    setErrorMsg('');
    setIsOpen(false);
    setActiveIndex(-1);
    navigate(`/champion/${createChampionSlug(champion.name)}?lane=${champion.lane}`);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    runSearch(keyword);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        setIsOpen(true);
        setActiveIndex((currentIndex) => Math.min(currentIndex + 1, results.length - 1));
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        setIsOpen(true);
        setActiveIndex((currentIndex) => Math.max(currentIndex - 1, 0));
      }
      return;
    }

    if (event.key === 'Enter') {
      if (results.length > 0) {
        event.preventDefault();
        selectChampion(results[activeIndex >= 0 ? activeIndex : 0]);
      }
      return;
    }

    if (event.key === 'Escape') {
      setKeyword('');
      setResults([]);
      setErrorMsg('');
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    }
  }

  const shouldShowDropdown = isOpen && (isLoading || results.length > 0 || errorMsg);

  return (
    <form
      ref={wrapperRef}
      className={`${styles.searchBar} ${styles[size]}`}
      onSubmit={handleSubmit}
    >
      <span className={styles.searchIcon}>
        <SearchIcon />
      </span>
      <input
        ref={inputRef}
        type="search"
        value={keyword}
        autoFocus={autoFocus}
        onChange={(event) => setKeyword(event.target.value)}
        onFocus={() => {
          if (results.length > 0 || errorMsg) {
            setIsOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
      />
      {keyword && (
        <button
          type="button"
          className={styles.clearButton}
          onClick={clearSearch}
          aria-label="Xoá tìm kiếm"
        >
          <CloseIcon />
        </button>
      )}
      {size === 'large' && (
        <button type="submit" className={styles.submitButton}>
          Tìm kiếm
        </button>
      )}

      {shouldShowDropdown && (
        <div className={styles.dropdown}>
          {isLoading ? (
            <LoadingRows />
          ) : results.length > 0 ? (
            <>
              <div className={styles.resultList}>
                {results.map((champion, index) => (
                  <ResultItem
                    key={champion.id}
                    champion={champion}
                    isActive={index === activeIndex}
                    onSelect={selectChampion}
                  />
                ))}
              </div>
              <div className={styles.dropdownFooter}>
                Nhấn Enter để xem tất cả kết quả cho '{keyword.trim()}'
              </div>
            </>
          ) : (
            <EmptyState message={errorMsg} />
          )}
        </div>
      )}
    </form>
  );
}

export default SearchBar;
