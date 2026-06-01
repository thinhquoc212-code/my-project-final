CREATE TABLE champions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  title VARCHAR(200) NOT NULL,
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT') NOT NULL,
  tier ENUM('S', 'A', 'B', 'C') NOT NULL,
  image_url VARCHAR(500),
  description TEXT,
  win_rate DECIMAL(5,2),
  pick_rate DECIMAL(5,2),
  ban_rate DECIMAL(5,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  thumbnail_url VARCHAR(500),
  instructor VARCHAR(100) NOT NULL,
  champion_focus VARCHAR(100),
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'),
  difficulty ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
  video_count INT DEFAULT 0,
  duration_hours DECIMAL(4,1),
  rating DECIMAL(3,1),
  rating_count INT DEFAULT 0,
  is_free TINYINT(1) DEFAULT 0,
  is_new TINYINT(1) DEFAULT 0,
  is_popular TINYINT(1) DEFAULT 0,
  updated_patch VARCHAR(10),
  tags JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE enrollments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_course (user_id, course_id),
  CONSTRAINT fk_enrollments_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_enrollments_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE course_lessons (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  episode_number INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  video_url VARCHAR(500),
  duration VARCHAR(10),
  views INT DEFAULT 0,
  rating DECIMAL(3,1),
  is_preview TINYINT(1) DEFAULT 0,
  sort_order INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_course_lessons_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE course_reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  user_id INT NOT NULL,
  rating DECIMAL(3,1) NOT NULL,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_course_user_review (course_id, user_id),
  CONSTRAINT fk_course_reviews_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_course_reviews_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE course_comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  lesson_id INT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_course_comments_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_course_comments_lesson
    FOREIGN KEY (lesson_id) REFERENCES course_lessons(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  CONSTRAINT fk_course_comments_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  amount DECIMAL(10,2),
  payment_method VARCHAR(100),
  card_number VARCHAR(100),
  status ENUM('success','pending') DEFAULT 'success',
  paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_payments_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

INSERT INTO courses
  (title, description, price, thumbnail_url, instructor, champion_focus, lane, difficulty,
   video_count, duration_hours, rating, rating_count, is_free, is_new, is_popular,
   updated_patch, tags)
VALUES
  ('ADC Fundamentals: Carry Every Fight', 'Nắm vững farm, trade, giữ vị trí và chuyển hóa lợi thế bot lane thành chiến thắng.', 99000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg', 'Coach Minh', 'Caitlyn', 'ADC', 'beginner', 18, 4.5, 4.8, 1320, 0, 0, 1, '14.10', JSON_ARRAY('ADC', 'Mechanics', 'Teamfight')),
  ('Jinx Late Game Hypercarry', 'Học cách sống sót đầu trận và bùng nổ giao tranh cuối trận với Jinx.', 129000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg', 'Challenger Kai', 'Jinx', 'ADC', 'intermediate', 22, 5.0, 4.9, 2180, 0, 0, 1, '14.10', JSON_ARRAY('ADC', 'Late Game', 'Positioning')),
  ('Lee Sin Jungle Tempo', 'Route rừng, gank timing và cách tạo áp lực sớm bằng Lee Sin.', 149000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg', 'Coach Long', 'Lee Sin', 'JUNGLE', 'advanced', 26, 6.5, 4.7, 1560, 0, 0, 1, '14.10', JSON_ARRAY('Jungle', 'Tempo', 'Gank')),
  ('Top Lane Trading Basics', 'Các nguyên tắc trao đổi chiêu, wave control và snowball ở đường trên.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_0.jpg', 'Coach An', 'Darius', 'TOP', 'beginner', 12, 2.8, 4.6, 850, 1, 1, 0, '14.10', JSON_ARRAY('Top', 'Trading', 'Wave')),
  ('Ahri Roaming Blueprint', 'Tối ưu đợt lính, roam timer và combo pick mục tiêu với Ahri.', 89000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg', 'Mid Master Vy', 'Ahri', 'MID', 'intermediate', 16, 3.6, 4.7, 930, 0, 1, 0, '14.10', JSON_ARRAY('Mid', 'Roaming', 'Pick')),
  ('Support Vision Masterclass', 'Cắm mắt, kiểm soát sông và mở giao tranh đúng thời điểm cho support.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_0.jpg', 'Support Pro Nam', 'Thresh', 'SUPPORT', 'beginner', 14, 3.1, 4.8, 1240, 1, 0, 1, '14.10', JSON_ARRAY('Support', 'Vision', 'Engage')),
  ('Yasuo Mechanics Lab', 'Luyện combo, quản lý lính và chọn giao tranh với Yasuo.', 159000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg', 'Coach Ken', 'Yasuo', 'MID', 'advanced', 30, 7.2, 4.5, 740, 0, 0, 0, '14.10', JSON_ARRAY('Mid', 'Mechanics', 'Duel')),
  ('Smolder Scaling ADC', 'Xây dựng thói quen stack, giữ vị trí và tối ưu sát thương cuối trận với Smolder.', 119000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Smolder_0.jpg', 'Challenger Rin', 'Smolder', 'ADC', 'intermediate', 20, 4.8, 4.9, 1420, 0, 1, 1, '14.10', JSON_ARRAY('ADC', 'Scaling', 'Late Game')),
  ('Kha''Zix Isolation Jungle', 'Cách tìm góc bắt lẻ, kiểm soát mục tiêu và snowball với Kha''Zix.', 139000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Khazix_0.jpg', 'Jungle Huy', 'Kha''Zix', 'JUNGLE', 'advanced', 24, 5.9, 4.6, 990, 0, 0, 0, '14.10', JSON_ARRAY('Jungle', 'Assassin', 'Snowball')),
  ('Leona Engage Support', 'Đọc thế lính, chọn góc all-in và peel giao tranh bằng Leona.', 79000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Leona_0.jpg', 'Support Pro Nam', 'Leona', 'SUPPORT', 'intermediate', 15, 3.4, 4.7, 680, 0, 0, 0, '14.10', JSON_ARRAY('Support', 'Engage', 'Teamfight')),
  ('Fiora Split Push System', 'Tư duy đẩy lẻ, quản lý teleport và thắng 1v1 với Fiora.', 169000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_0.jpg', 'Top King Bao', 'Fiora', 'TOP', 'advanced', 28, 6.8, 4.8, 1110, 0, 0, 1, '14.10', JSON_ARRAY('Top', 'Split Push', 'Duel')),
  ('Nami Lane Control Free Course', 'Học poke, sustain và setup giao tranh cơ bản với Nami.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nami_0.jpg', 'Coach Linh', 'Nami', 'SUPPORT', 'beginner', 10, 2.2, 4.5, 520, 1, 1, 0, '14.10', JSON_ARRAY('Support', 'Poke', 'Beginner'));

INSERT INTO champions
  (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
VALUES
  (
    'Jinx',
    'The Loose Cannon',
    'ADC',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg',
    'Hyper-carry marksman with strong late-game teamfight damage.',
    51.80,
    13.90,
    5.20
  ),
  (
    'Thresh',
    'The Chain Warden',
    'SUPPORT',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_0.jpg',
    'Playmaking support with hooks, lantern saves, and strong engage control.',
    51.30,
    9.40,
    3.80
  ),
  (
    'Ahri',
    'The Nine-Tailed Fox',
    'MID',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg',
    'Mobile mage-assassin with pick potential and reliable roams.',
    52.10,
    8.80,
    2.70
  ),
  (
    'Lee Sin',
    'The Blind Monk',
    'JUNGLE',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg',
    'High-tempo jungler with early pressure, mobility, and playmaking kicks.',
    49.90,
    8.70,
    11.00
  ),
  (
    'Darius',
    'The Hand of Noxus',
    'TOP',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_0.jpg',
    'Lane-dominant juggernaut with strong all-in threat and reset damage.',
    50.70,
    8.50,
    19.40
  ),
  (
    'Yasuo',
    'The Unforgiven',
    'MID',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg',
    'High-skill skirmisher with strong scaling and knock-up synergy.',
    50.50,
    9.30,
    19.60
  ),
  (
    'Lux',
    'The Lady of Luminosity',
    'SUPPORT',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_0.jpg',
    'Long-range mage support with poke, shielding, and burst pick tools.',
    50.90,
    11.50,
    13.10
  ),
  (
    'Vi',
    'The Piltover Enforcer',
    'JUNGLE',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vi_0.jpg',
    'Reliable engage jungler with targeted lockdown and strong gank setup.',
    51.40,
    2.50,
    1.90
  ),
  (
    'Jhin',
    'The Virtuoso',
    'ADC',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jhin_0.jpg',
    'Utility marksman with long-range catch tools and controlled burst damage.',
    50.80,
    16.90,
    3.80
  ),
  (
    'Yone',
    'The Unforgotten',
    'MID',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yone_0.jpg',
    'Scaling melee carry with mixed damage, engage reach, and strong dueling.',
    50.60,
    7.40,
    6.70
  ),
  (
    'Garen',
    'The Might of Demacia',
    'TOP',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Garen_0.jpg',
    'Durable top lane fighter with simple trades, sustain, and execute pressure.',
    51.20,
    7.80,
    4.10
  ),
  (
    'Fiora',
    'The Grand Duelist',
    'TOP',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_0.jpg',
    'Split-pushing duelist with strong scaling and high outplay potential.',
    51.60,
    6.90,
    13.50
  ),
  (
    'Camille',
    'The Steel Shadow',
    'TOP',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Camille_0.jpg',
    'Mobile fighter with precise engage tools and strong side-lane threat.',
    50.80,
    5.70,
    8.60
  ),
  (
    'Malphite',
    'Shard of the Monolith',
    'TOP',
    'C',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Malphite_0.jpg',
    'Armor-stacking tank with reliable teamfight engage.',
    49.80,
    4.90,
    6.30
  ),
  (
    'Kha''Zix',
    'The Voidreaver',
    'JUNGLE',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Khazix_0.jpg',
    'Isolation-focused assassin jungler with strong pick and snowball power.',
    51.90,
    8.20,
    10.70
  ),
  (
    'Elise',
    'The Spider Queen',
    'JUNGLE',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Elise_0.jpg',
    'Early-game jungler with strong tower dives and pick setup.',
    50.20,
    3.40,
    2.60
  ),
  (
    'Jarvan IV',
    'The Exemplar of Demacia',
    'JUNGLE',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/JarvanIV_0.jpg',
    'Engage jungler with reliable ganks and teamfight lockdown.',
    50.90,
    6.80,
    5.40
  ),
  (
    'Master Yi',
    'The Wuju Bladesman',
    'JUNGLE',
    'C',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/MasterYi_0.jpg',
    'Reset-based melee carry who scales hard when allowed to farm.',
    49.60,
    5.90,
    12.80
  ),
  (
    'Zed',
    'The Master of Shadows',
    'MID',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_0.jpg',
    'Mobile AD assassin with strong lane pressure and backline threat.',
    51.10,
    8.40,
    18.20
  ),
  (
    'Orianna',
    'The Lady of Clockwork',
    'MID',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Orianna_0.jpg',
    'Control mage with strong scaling, utility, and teamfight damage.',
    50.30,
    4.60,
    1.40
  ),
  (
    'Syndra',
    'The Dark Sovereign',
    'MID',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Syndra_0.jpg',
    'Burst mage with lane control and long-range pick potential.',
    50.70,
    5.20,
    3.20
  ),
  (
    'Akali',
    'The Rogue Assassin',
    'MID',
    'C',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_0.jpg',
    'High-skill assassin with strong skirmishing but demanding execution.',
    49.40,
    7.10,
    9.90
  ),
  (
    'Caitlyn',
    'The Sheriff of Piltover',
    'ADC',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg',
    'Long-range marksman with strong lane control and siege pressure.',
    51.70,
    14.20,
    11.30
  ),
  (
    'Ezreal',
    'The Prodigal Explorer',
    'ADC',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ezreal_0.jpg',
    'Safe poke marksman with flexible builds and strong mid-game damage.',
    50.60,
    18.40,
    4.70
  ),
  (
    'Kai''Sa',
    'Daughter of the Void',
    'ADC',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kaisa_0.jpg',
    'Scaling marksman-assassin hybrid with strong dive follow-up.',
    50.10,
    12.90,
    6.80
  ),
  (
    'Vayne',
    'The Night Hunter',
    'ADC',
    'C',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vayne_0.jpg',
    'Late-game duelist marksman with true damage and high mechanical demand.',
    49.70,
    8.10,
    7.20
  ),
  (
    'Leona',
    'The Radiant Dawn',
    'SUPPORT',
    'S',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Leona_0.jpg',
    'Hard-engage support with layered crowd control and strong all-ins.',
    51.50,
    7.60,
    5.90
  ),
  (
    'Lulu',
    'The Fae Sorceress',
    'SUPPORT',
    'A',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lulu_0.jpg',
    'Enchanter support that protects hyper-carries and controls skirmishes.',
    50.80,
    9.70,
    8.40
  ),
  (
    'Nami',
    'The Tidecaller',
    'SUPPORT',
    'B',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nami_0.jpg',
    'Poke and sustain support with strong trading patterns and engage follow-up.',
    50.40,
    6.20,
    2.10
  ),
  (
    'Nautilus',
    'The Titan of the Depths',
    'SUPPORT',
    'C',
    'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nautilus_0.jpg',
    'Reliable hook support with heavy crowd control and pick setup.',
    49.90,
    10.30,
    14.60
  );

CREATE TABLE champion_builds (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT') NOT NULL,
  item_1 VARCHAR(100),
  item_2 VARCHAR(100),
  item_3 VARCHAR(100),
  item_4 VARCHAR(100),
  item_5 VARCHAR(100),
  item_6 VARCHAR(100),
  item_1_img VARCHAR(500),
  item_2_img VARCHAR(500),
  item_3_img VARCHAR(500),
  item_4_img VARCHAR(500),
  item_5_img VARCHAR(500),
  item_6_img VARCHAR(500),
  boots VARCHAR(100),
  boots_img VARCHAR(500),
  win_rate DECIMAL(5,2),
  pick_rate DECIMAL(5,2),
  patch VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_champion_builds_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE champion_runes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT') NOT NULL,
  primary_tree VARCHAR(50),
  keystone VARCHAR(100),
  keystone_img VARCHAR(500),
  rune_1 VARCHAR(100),
  rune_2 VARCHAR(100),
  rune_3 VARCHAR(100),
  rune_1_img VARCHAR(500),
  rune_2_img VARCHAR(500),
  rune_3_img VARCHAR(500),
  secondary_tree VARCHAR(50),
  secondary_rune_1 VARCHAR(100),
  secondary_rune_2 VARCHAR(100),
  secondary_rune_1_img VARCHAR(500),
  secondary_rune_2_img VARCHAR(500),
  shard_1 VARCHAR(50),
  shard_2 VARCHAR(50),
  shard_3 VARCHAR(50),
  win_rate DECIMAL(5,2),
  patch VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_champion_runes_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE champion_spells (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT') NOT NULL,
  spell_1 ENUM('Ignite','Flash','Exhaust','Ghost','Barrier','Cleanse','Teleport','Smite','Heal'),
  spell_2 ENUM('Ignite','Flash','Exhaust','Ghost','Barrier','Cleanse','Teleport','Smite','Heal'),
  spell_1_img VARCHAR(500),
  spell_2_img VARCHAR(500),
  win_rate DECIMAL(5,2),
  patch VARCHAR(10),
  CONSTRAINT fk_champion_spells_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE champion_skill_order (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  lane ENUM('TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT') NOT NULL,
  skill_priority VARCHAR(10),
  max_first CHAR(1),
  levels JSON,
  patch VARCHAR(10),
  CONSTRAINT fk_champion_skill_order_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE champion_abilities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  ability_key ENUM('P', 'Q', 'W', 'E', 'R') NOT NULL,
  name VARCHAR(100),
  description TEXT,
  image_url VARCHAR(500),
  cooldown VARCHAR(100),
  cost VARCHAR(100),
  `range` VARCHAR(100),
  CONSTRAINT fk_champion_abilities_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE champion_counters (
  id INT PRIMARY KEY AUTO_INCREMENT,
  champion_id INT NOT NULL,
  counter_champion_id INT NOT NULL,
  type ENUM('strong_against', 'weak_against') NOT NULL,
  win_rate_vs DECIMAL(5,2),
  CONSTRAINT fk_champion_counters_champion
    FOREIGN KEY (champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_champion_counters_counter
    FOREIGN KEY (counter_champion_id) REFERENCES champions(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

INSERT INTO champions
  (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT
  'Smolder',
  'The Fiery Fledgling',
  'ADC',
  'S',
  'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Smolder_0.jpg',
  'Scaling marksman caster who grows into a late-game dragon threat through stacking and spell rotations.',
  51.00,
  15.00,
  44.30
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Smolder');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Senna', 'The Redeemer', 'SUPPORT', 'S', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Senna_0.jpg', 'Support marksman with scaling utility and long-range pressure.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Senna');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Twitch', 'The Plague Rat', 'ADC', 'B', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Twitch_0.jpg', 'Stealth marksman with strong ambush and late-game teamfight damage.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Twitch');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Draven', 'The Glorious Executioner', 'ADC', 'A', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Draven_0.jpg', 'Snowball marksman with high early damage and axe management.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Draven');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Tristana', 'The Yordle Gunner', 'ADC', 'B', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Tristana_0.jpg', 'Reset marksman with burst trades and strong objective pressure.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Tristana');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Ashe', 'The Frost Archer', 'ADC', 'B', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ashe_0.jpg', 'Utility marksman with slows, vision control, and global engage.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Ashe');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Sivir', 'The Battle Mistress', 'ADC', 'C', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sivir_0.jpg', 'Waveclear marksman with team movement speed and spell shield safety.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Sivir');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Zeri', 'The Spark of Zaun', 'ADC', 'C', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zeri_0.jpg', 'Mobile marksman who excels in extended fights and repositioning.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Zeri');

INSERT INTO champions (name, title, lane, tier, image_url, description, win_rate, pick_rate, ban_rate)
SELECT 'Lucian', 'The Purifier', 'ADC', 'B', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lucian_0.jpg', 'Short-range marksman with burst trades and aggressive lane pressure.', 50.00, 5.00, 3.00
WHERE NOT EXISTS (SELECT 1 FROM champions WHERE name = 'Lucian');

SET @smolder_id = (SELECT id FROM champions WHERE name = 'Smolder' LIMIT 1);
SET @senna_id = (SELECT id FROM champions WHERE name = 'Senna' LIMIT 1);
SET @twitch_id = (SELECT id FROM champions WHERE name = 'Twitch' LIMIT 1);
SET @draven_id = (SELECT id FROM champions WHERE name = 'Draven' LIMIT 1);
SET @tristana_id = (SELECT id FROM champions WHERE name = 'Tristana' LIMIT 1);
SET @ashe_id = (SELECT id FROM champions WHERE name = 'Ashe' LIMIT 1);
SET @sivir_id = (SELECT id FROM champions WHERE name = 'Sivir' LIMIT 1);
SET @zeri_id = (SELECT id FROM champions WHERE name = 'Zeri' LIMIT 1);
SET @lucian_id = (SELECT id FROM champions WHERE name = 'Lucian' LIMIT 1);

INSERT INTO champion_builds
  (champion_id, lane, item_1, item_2, item_3, item_4, item_5, item_6,
   item_1_img, item_2_img, item_3_img, item_4_img, item_5_img, item_6_img,
   boots, boots_img, win_rate, pick_rate, patch)
VALUES
  (
    @smolder_id,
    'ADC',
    'Essence Reaver',
    'Black Cleaver',
    'Spear of Shojin',
    'Infinity Edge',
    'Rapid Firecannon',
    'Guardian Angel',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3508.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3071.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3161.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3031.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3094.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3026.png',
    'Ionian Boots of Lucidity',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3158.png',
    51.30,
    15.00,
    '26.11'
  );

INSERT INTO champion_runes
  (champion_id, lane, primary_tree, keystone, keystone_img,
   rune_1, rune_2, rune_3, rune_1_img, rune_2_img, rune_3_img,
   secondary_tree, secondary_rune_1, secondary_rune_2,
   secondary_rune_1_img, secondary_rune_2_img,
   shard_1, shard_2, shard_3, win_rate, patch)
VALUES
  (
    @smolder_id,
    'ADC',
    'Sorcery',
    'Arcane Comet',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/AurelionSol.png',
    'Manaflow Band',
    'Transcendence',
    'Scorch',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Ryze.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Zilean.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Brand.png',
    'Inspiration',
    'Magical Footwear',
    'Jack Of All Trades',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Ezreal.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/TwistedFate.png',
    'Adaptive Force',
    'Move Speed',
    'Scaling Health',
    51.20,
    '26.11'
  );

INSERT INTO champion_spells
  (champion_id, lane, spell_1, spell_2, spell_1_img, spell_2_img, win_rate, patch)
VALUES
  (
    @smolder_id,
    'ADC',
    'Flash',
    'Barrier',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SummonerFlash.png',
    'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SummonerBarrier.png',
    51.00,
    '26.11'
  );

INSERT INTO champion_skill_order
  (champion_id, lane, skill_priority, max_first, levels, patch)
VALUES
  (
    @smolder_id,
    'ADC',
    'R>Q>W>E',
    'Q',
    JSON_OBJECT('1','Q','2','W','3','E','4','Q','5','Q','6','R','7','Q','8','W','9','Q','10','W','11','R','12','W','13','W','14','E','15','E','16','R','17','E','18','E'),
    '26.11'
  );

INSERT INTO champion_abilities
  (champion_id, ability_key, name, description, image_url, cooldown, cost, `range`)
VALUES
  (@smolder_id, 'P', 'Dragon Practice', 'Smolder gains stacks as he hits champions and kills minions with abilities, empowering his basic spells over time.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/Smolder_Passive.png', 'Passive', 'None', 'Self'),
  (@smolder_id, 'Q', 'Super Scorcher Breath', 'Smolder breathes fire at a target. This is his main stacking and damage spell, evolving as he gains stacks.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SmolderQ.png', '5.5/5/4.5/4/3.5s', '23/26/29/32/35 Mana', '550'),
  (@smolder_id, 'W', 'Achooo!', 'Smolder sneezes a fiery glob that damages and slows enemies, helping him poke and control trades.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SmolderW.png', '14/13/12/11/10s', '60 Mana', '1150'),
  (@smolder_id, 'E', 'Flap, Flap, Flap', 'Smolder takes flight, gaining movement speed and firing at nearby enemies while repositioning.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SmolderE.png', '24/22/20/18/16s', '65 Mana', 'Self'),
  (@smolder_id, 'R', 'MMOOOMMMM!', 'Smolder calls his mother to breathe fire in a long line, damaging enemies and healing Smolder if he is hit.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SmolderR.png', '120/100/80s', '100 Mana', 'Global line');

INSERT INTO champion_counters
  (champion_id, counter_champion_id, type, win_rate_vs)
VALUES
  (@smolder_id, @sivir_id, 'strong_against', 53.40),
  (@smolder_id, @zeri_id, 'strong_against', 52.80),
  (@smolder_id, @lucian_id, 'strong_against', 52.10),
  (@smolder_id, @ashe_id, 'strong_against', 51.40),
  (@smolder_id, @tristana_id, 'strong_against', 50.90),
  (@smolder_id, @senna_id, 'weak_against', 46.20),
  (@smolder_id, @twitch_id, 'weak_against', 46.40),
  (@smolder_id, @draven_id, 'weak_against', 47.70),
  (@smolder_id, @tristana_id, 'weak_against', 48.10),
  (@smolder_id, @ashe_id, 'weak_against', 49.50);

-- Build Guide admin extensions for existing installs.
ALTER TABLE champion_builds
  ADD COLUMN build_name VARCHAR(100) DEFAULT 'Recommended Build',
  ADD COLUMN situational_1 VARCHAR(100),
  ADD COLUMN situational_1_img VARCHAR(500),
  ADD COLUMN situational_2 VARCHAR(100),
  ADD COLUMN situational_2_img VARCHAR(500),
  ADD COLUMN note TEXT,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_champion_lane (champion_id, lane);

ALTER TABLE champion_runes
  ADD COLUMN primary_rune_1 VARCHAR(100),
  ADD COLUMN primary_rune_1_img VARCHAR(500),
  ADD COLUMN primary_rune_2 VARCHAR(100),
  ADD COLUMN primary_rune_2_img VARCHAR(500),
  ADD COLUMN primary_rune_3 VARCHAR(100),
  ADD COLUMN primary_rune_3_img VARCHAR(500),
  ADD COLUMN note TEXT,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_champion_lane_rune (champion_id, lane);

ALTER TABLE champion_spells
  MODIFY COLUMN spell_1 VARCHAR(50),
  MODIFY COLUMN spell_2 VARCHAR(50),
  ADD COLUMN note TEXT,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1,
  ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_champion_lane_spell (champion_id, lane);

ALTER TABLE champion_skill_order
  MODIFY COLUMN skill_priority VARCHAR(20),
  ADD COLUMN note TEXT,
  ADD COLUMN is_active TINYINT(1) DEFAULT 1,
  ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_champion_lane_skill (champion_id, lane);

ALTER TABLE champion_abilities
  ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_champion_ability (champion_id, ability_key);

ALTER TABLE champion_counters
  ADD COLUMN note VARCHAR(200),
  ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ADD UNIQUE KEY unique_counter (champion_id, counter_champion_id, type);

-- Sample Build Guide data for Jinx ADC.
SET @jinx_id := (SELECT id FROM champions WHERE LOWER(name) = 'jinx' LIMIT 1);

INSERT INTO champion_builds (
  champion_id, lane, build_name,
  item_1, item_1_img, item_2, item_2_img, item_3, item_3_img,
  item_4, item_4_img, item_5, item_5_img, item_6, item_6_img,
  boots, boots_img, situational_1, situational_1_img, situational_2, situational_2_img,
  win_rate, pick_rate, patch, note, is_active
)
SELECT
  @jinx_id, 'ADC', 'Recommended Hypercarry Build',
  'Kraken Slayer', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/6672.png',
  'Berserker''s Greaves', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3006.png',
  'Infinity Edge', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3031.png',
  'Runaan''s Hurricane', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3085.png',
  'Lord Dominik''s Regards', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3036.png',
  'Guardian Angel', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3026.png',
  'Berserker''s Greaves', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3006.png',
  'Bloodthirster', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3072.png',
  'Mercurial Scimitar', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3139.png',
  52.40, 18.70, '14.24', 'Spike around three items, then protect shutdowns with defensive options.', 1
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE
  build_name = VALUES(build_name), item_1 = VALUES(item_1), item_1_img = VALUES(item_1_img),
  item_2 = VALUES(item_2), item_2_img = VALUES(item_2_img), item_3 = VALUES(item_3), item_3_img = VALUES(item_3_img),
  item_4 = VALUES(item_4), item_4_img = VALUES(item_4_img), item_5 = VALUES(item_5), item_5_img = VALUES(item_5_img),
  item_6 = VALUES(item_6), item_6_img = VALUES(item_6_img), boots = VALUES(boots), boots_img = VALUES(boots_img),
  situational_1 = VALUES(situational_1), situational_1_img = VALUES(situational_1_img),
  situational_2 = VALUES(situational_2), situational_2_img = VALUES(situational_2_img),
  win_rate = VALUES(win_rate), pick_rate = VALUES(pick_rate), patch = VALUES(patch), note = VALUES(note), is_active = 1;

INSERT INTO champion_runes (
  champion_id, lane, primary_tree, keystone, keystone_img,
  primary_rune_1, primary_rune_1_img, primary_rune_2, primary_rune_2_img, primary_rune_3, primary_rune_3_img,
  rune_1, rune_1_img, rune_2, rune_2_img, rune_3, rune_3_img,
  secondary_tree, secondary_rune_1, secondary_rune_1_img, secondary_rune_2, secondary_rune_2_img,
  shard_1, shard_2, shard_3, win_rate, patch, note, is_active
)
SELECT
  @jinx_id, 'ADC', 'Precision', 'Lethal Tempo', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png',
  'Presence of Mind', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/PresenceOfMind/PresenceOfMind.png',
  'Legend: Alacrity', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/LegendAlacrity/LegendAlacrity.png',
  'Coup de Grace', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/CoupDeGrace/CoupDeGrace.png',
  'Presence of Mind', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/PresenceOfMind/PresenceOfMind.png',
  'Legend: Alacrity', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/LegendAlacrity/LegendAlacrity.png',
  'Coup de Grace', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/CoupDeGrace/CoupDeGrace.png',
  'Inspiration', 'Magical Footwear', 'https://ddragon.canisback.com/img/perk-images/Styles/Inspiration/MagicalFootwear/MagicalFootwear.png',
  'Biscuit Delivery', 'https://ddragon.canisback.com/img/perk-images/Styles/Inspiration/BiscuitDelivery/BiscuitDelivery.png',
  'Attack Speed', 'Adaptive Force', 'Scaling Health', 52.10, '14.24', 'Use this setup for extended fights and front-to-back teamfights.', 1
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE
  primary_tree = VALUES(primary_tree), keystone = VALUES(keystone), keystone_img = VALUES(keystone_img),
  primary_rune_1 = VALUES(primary_rune_1), primary_rune_1_img = VALUES(primary_rune_1_img),
  primary_rune_2 = VALUES(primary_rune_2), primary_rune_2_img = VALUES(primary_rune_2_img),
  primary_rune_3 = VALUES(primary_rune_3), primary_rune_3_img = VALUES(primary_rune_3_img),
  rune_1 = VALUES(rune_1), rune_1_img = VALUES(rune_1_img), rune_2 = VALUES(rune_2), rune_2_img = VALUES(rune_2_img),
  rune_3 = VALUES(rune_3), rune_3_img = VALUES(rune_3_img),
  secondary_tree = VALUES(secondary_tree), secondary_rune_1 = VALUES(secondary_rune_1),
  secondary_rune_1_img = VALUES(secondary_rune_1_img), secondary_rune_2 = VALUES(secondary_rune_2),
  secondary_rune_2_img = VALUES(secondary_rune_2_img), shard_1 = VALUES(shard_1), shard_2 = VALUES(shard_2),
  shard_3 = VALUES(shard_3), win_rate = VALUES(win_rate), patch = VALUES(patch), note = VALUES(note), is_active = 1;

INSERT INTO champion_spells (
  champion_id, lane, spell_1, spell_2, spell_1_img, spell_2_img, win_rate, patch, note, is_active
)
SELECT
  @jinx_id, 'ADC', 'Flash', 'Heal',
  'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SummonerFlash.png',
  'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/SummonerHeal.png',
  51.90, '14.24', 'Default bot lane spells for safety and skirmish tempo.', 1
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE
  spell_1 = VALUES(spell_1), spell_2 = VALUES(spell_2), spell_1_img = VALUES(spell_1_img),
  spell_2_img = VALUES(spell_2_img), win_rate = VALUES(win_rate), patch = VALUES(patch), note = VALUES(note), is_active = 1;

INSERT INTO champion_skill_order (
  champion_id, lane, skill_priority, max_first, levels, patch, note, is_active
)
SELECT
  @jinx_id, 'ADC', 'R>Q>W>E', 'Q',
  JSON_OBJECT('1','Q','2','W','3','E','4','Q','5','Q','6','R','7','Q','8','W','9','Q','10','W','11','R','12','W','13','W','14','E','15','E','16','R','17','E','18','E'),
  '14.24', 'Max Q first for DPS, W second for poke and chase windows.', 1
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE
  skill_priority = VALUES(skill_priority), max_first = VALUES(max_first), levels = VALUES(levels),
  patch = VALUES(patch), note = VALUES(note), is_active = 1;

INSERT INTO champion_abilities (champion_id, ability_key, name, description, image_url, cooldown, cost, range)
SELECT @jinx_id, ability_key, name, description, image_url, cooldown, cost, range
FROM (
  SELECT 'P' ability_key, 'Get Excited!' name, 'Jinx gains a burst of movement and attack speed after damaging enemy champions, turrets or epic monsters that die shortly after.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/passive/Jinx_Passive.png' image_url, 'Passive' cooldown, 'None' cost, 'Self' range
  UNION ALL SELECT 'Q', 'Switcheroo!', 'Jinx swaps between minigun ramping attack speed and rockets with extra range and splash damage.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/JinxQ.png', '0.9s', '20 Mana per rocket', 'Self'
  UNION ALL SELECT 'W', 'Zap!', 'Jinx fires a long range shock blast that damages, reveals and slows the first enemy hit.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/JinxW.png', '8/7/6/5/4s', '50/60/70/80/90 Mana', '1450'
  UNION ALL SELECT 'E', 'Flame Chompers!', 'Jinx throws traps that arm after a short delay, rooting enemies who step on them.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/JinxE.png', '24/20.5/17/13.5/10s', '90 Mana', '900'
  UNION ALL SELECT 'R', 'Super Mega Death Rocket!', 'Jinx fires a global rocket that gains damage over distance and deals bonus damage based on missing health.', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/JinxR.png', '75/65/55s', '100 Mana', 'Global'
) AS data
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE
  name = VALUES(name), description = VALUES(description), image_url = VALUES(image_url),
  cooldown = VALUES(cooldown), cost = VALUES(cost), range = VALUES(range);

INSERT INTO champion_counters (champion_id, counter_champion_id, type, win_rate_vs, note)
SELECT @jinx_id, c.id, data.type, data.win_rate_vs, data.note
FROM (
  SELECT 'Sivir' name, 'strong_against' type, 54.20 win_rate_vs, 'Outscales and outranges her in extended fights.' note
  UNION ALL SELECT 'Ashe', 'strong_against', 53.40, 'Punish low mobility after support pressure.'
  UNION ALL SELECT 'Lucian', 'strong_against', 52.80, 'Survive early burst and win later teamfights.'
  UNION ALL SELECT 'Draven', 'weak_against', 46.70, 'Avoid early all-ins and respect axe lane pressure.'
  UNION ALL SELECT 'Twitch', 'weak_against', 47.30, 'Track stealth timers and keep river vision.'
  UNION ALL SELECT 'Caitlyn', 'weak_against', 48.10, 'Respect range poke and avoid trap zones.'
) AS data
JOIN champions c ON LOWER(c.name) = LOWER(data.name)
WHERE @jinx_id IS NOT NULL
ON DUPLICATE KEY UPDATE win_rate_vs = VALUES(win_rate_vs), note = VALUES(note);

INSERT IGNORE INTO users (username, email, password_hash, role)
VALUES
  ('ChallengerMinh', 'challenger.minh@example.com', '$2a$10$abcdefghijklmnopqrstuuQjYhslv3SdArQ7xAO5Xw4aSdrW9InOa', 'user'),
  ('BotLaneLinh', 'botlane.linh@example.com', '$2a$10$abcdefghijklmnopqrstuuQjYhslv3SdArQ7xAO5Xw4aSdrW9InOa', 'user'),
  ('MacroHuy', 'macro.huy@example.com', '$2a$10$abcdefghijklmnopqrstuuQjYhslv3SdArQ7xAO5Xw4aSdrW9InOa', 'user'),
  ('SupportNam', 'support.nam@example.com', '$2a$10$abcdefghijklmnopqrstuuQjYhslv3SdArQ7xAO5Xw4aSdrW9InOa', 'user'),
  ('TopBao', 'top.bao@example.com', '$2a$10$abcdefghijklmnopqrstuuQjYhslv3SdArQ7xAO5Xw4aSdrW9InOa', 'user');

INSERT INTO course_lessons
  (course_id, episode_number, title, description, video_url, duration, views, rating, is_preview, sort_order)
VALUES
  (1, 1, 'Wave Control: First Three Waves', 'Cách dựng lợi thế lính đầu trận để có quyền đánh và quyền recall.', '', '04:23', 12, 5.0, 1, 1),
  (1, 2, 'Trading Windows In Bot Lane', 'Nhận biết thời điểm trao đổi chiêu khi đối thủ dùng hụt kỹ năng chính.', '', '05:18', 9, 4.9, 1, 2),
  (1, 3, 'Crash, Bounce And Freeze', 'Ba trạng thái wave quan trọng giúp ADC farm an toàn và ép đối thủ.', '', '06:41', 15, 5.0, 0, 3),
  (1, 4, 'Recall Timing Blueprint', 'Biến wave thành nhịp mua đồ tốt hơn trước khi rồng hoặc giao tranh nhỏ.', '', '03:57', 8, 4.8, 0, 4),
  (1, 5, 'Positioning Around Skillshots', 'Giữ khoảng cách để vẫn gây sát thương mà không bị mở giao tranh.', '', '07:12', 19, 5.0, 0, 5),
  (1, 6, 'Mid Game Rotation', 'Khi nào đổi lane, khi nào giữ bot và cách lấy trụ an toàn.', '', '05:34', 11, 4.9, 0, 6),
  (1, 7, 'Dragon Fight Setup', 'Chuẩn bị wave, tầm nhìn và góc đứng trước giao tranh mục tiêu.', '', '06:08', 13, 5.0, 0, 7),
  (1, 8, 'Late Game Carry Checklist', 'Checklist cuối trận cho ADC: wave, item spike, flash timer và target focus.', '', '04:56', 10, 4.9, 0, 8);

INSERT INTO course_reviews (course_id, user_id, rating, comment)
SELECT 1, id, 5.0, 'Khoá học giải thích wave control rất dễ hiểu, áp dụng vào rank thấy khác biệt ngay.'
FROM users WHERE email = 'challenger.minh@example.com';

INSERT INTO course_reviews (course_id, user_id, rating, comment)
SELECT 1, id, 5.0, 'Phần recall timing và setup rồng rất thực tế, phù hợp người chơi ADC muốn leo rank.'
FROM users WHERE email = 'botlane.linh@example.com';

INSERT INTO course_reviews (course_id, user_id, rating, comment)
SELECT 1, id, 5.0, 'Bài học ngắn nhưng cô đọng, có checklist rõ ràng để luyện từng ngày.'
FROM users WHERE email = 'macro.huy@example.com';

INSERT INTO course_comments (course_id, lesson_id, user_id, content)
SELECT 1, NULL, id, 'Mình nên freeze wave khi support đi roam hay cứ đẩy nhanh để reset?'
FROM users WHERE email = 'challenger.minh@example.com';

INSERT INTO course_comments (course_id, lesson_id, user_id, content)
SELECT 1, NULL, id, 'Bài crash wave rất hay, mong có thêm ví dụ khi gặp engage support.'
FROM users WHERE email = 'botlane.linh@example.com';

INSERT INTO course_comments (course_id, lesson_id, user_id, content)
SELECT 1, NULL, id, 'Nếu bị mất flash trước rồng thì nên đổi vị trí đứng như thế nào?'
FROM users WHERE email = 'macro.huy@example.com';

INSERT INTO course_comments (course_id, lesson_id, user_id, content)
SELECT 1, NULL, id, 'Phần late game checklist giúp mình bớt chết lẻ hơn nhiều.'
FROM users WHERE email = 'support.nam@example.com';

INSERT INTO course_comments (course_id, lesson_id, user_id, content)
SELECT 1, NULL, id, 'Có thể thêm bài riêng về cách đánh khi support là enchanter không?'
FROM users WHERE email = 'top.bao@example.com';

ALTER TABLE users
  MODIFY COLUMN role ENUM('admin','instructor','student') NOT NULL DEFAULT 'student',
  ADD COLUMN status ENUM('active','banned') DEFAULT 'active',
  ADD COLUMN avatar_url VARCHAR(500),
  ADD COLUMN last_login TIMESTAMP NULL;

ALTER TABLE champions
  ADD COLUMN difficulty ENUM('low','medium','high') DEFAULT 'medium',
  ADD COLUMN is_visible TINYINT(1) DEFAULT 1,
  ADD COLUMN tags JSON;

CREATE TABLE IF NOT EXISTS course_categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE courses
  ADD COLUMN status ENUM('draft','published','hidden') DEFAULT 'draft',
  ADD COLUMN instructor_id INT NULL,
  ADD COLUMN category_id INT NULL,
  ADD INDEX idx_courses_status (status),
  ADD INDEX idx_courses_instructor (instructor_id),
  ADD INDEX idx_courses_category (category_id),
  ADD CONSTRAINT fk_courses_instructor_admin
    FOREIGN KEY (instructor_id) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  ADD CONSTRAINT fk_courses_category_admin
    FOREIGN KEY (category_id) REFERENCES course_categories(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE;

INSERT INTO courses
  (title, description, price, thumbnail_url, instructor, champion_focus, lane, difficulty,
   video_count, duration_hours, rating, rating_count, is_free, is_new, is_popular,
   updated_patch, tags, status)
SELECT * FROM (
  SELECT 'Riven Top Lane Mechanics' AS title, 'Master animation cancels, trading windows and side lane pressure with Riven.' AS description, 149000 AS price, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Riven_0.jpg' AS thumbnail_url, 'Coach Vale' AS instructor, 'Riven' AS champion_focus, 'TOP' AS lane, 'advanced' AS difficulty, 24 AS video_count, 5.6 AS duration_hours, 4.8 AS rating, 1460 AS rating_count, 0 AS is_free, 1 AS is_new, 1 AS is_popular, '14.10' AS updated_patch, JSON_ARRAY('Top', 'Mechanics', 'Duel') AS tags, 'published' AS status
  UNION ALL SELECT 'Graves Jungle Clear Path', 'Build faster clears, invade timing and objective control for tempo jungling.', 119000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Graves_0.jpg', 'Jungle Vex', 'Graves', 'JUNGLE', 'intermediate', 19, 4.4, 4.7, 980, 0, 0, 1, '14.10', JSON_ARRAY('Jungle', 'Clear', 'Tempo'), 'published'
  UNION ALL SELECT 'Zed Assassin Kill Windows', 'Learn shadows, cooldown tracking and roam setups to convert leads into picks.', 159000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_0.jpg', 'Mid Ace Ren', 'Zed', 'MID', 'advanced', 27, 6.2, 4.6, 1210, 0, 0, 1, '14.10', JSON_ARRAY('Mid', 'Assassin', 'Roaming'), 'published'
  UNION ALL SELECT 'Lux Support Poke System', 'Control lane spacing, vision pockets and long range picks with Lux support.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_0.jpg', 'Support Mira', 'Lux', 'SUPPORT', 'beginner', 11, 2.6, 4.5, 640, 1, 1, 0, '14.10', JSON_ARRAY('Support', 'Poke', 'Vision'), 'published'
  UNION ALL SELECT 'Ezreal Skillshot ADC Course', 'Improve skillshot accuracy, lane safety and mid game poke patterns on Ezreal.', 99000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ezreal_0.jpg', 'ADC Theo', 'Ezreal', 'ADC', 'intermediate', 18, 3.9, 4.7, 1130, 0, 0, 0, '14.10', JSON_ARRAY('ADC', 'Skillshots', 'Poke'), 'published'
  UNION ALL SELECT 'Ornn Weakside Top Guide', 'Absorb pressure, manage waves and scale into late game teamfights with Ornn.', 89000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ornn_0.jpg', 'Top Forge Dan', 'Ornn', 'TOP', 'beginner', 14, 3.3, 4.6, 730, 0, 0, 0, '14.10', JSON_ARRAY('Top', 'Weakside', 'Teamfight'), 'published'
  UNION ALL SELECT 'Elise Early Game Jungle', 'Plan dives, track enemy jungle and snowball lanes before plates fall.', 139000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Elise_0.jpg', 'Jungle Vex', 'Elise', 'JUNGLE', 'advanced', 23, 5.1, 4.8, 870, 0, 1, 0, '14.10', JSON_ARRAY('Jungle', 'Dive', 'Early Game'), 'published'
  UNION ALL SELECT 'Syndra Mid Lane Control', 'Use priority, stun angles and burst windows to control mid lane tempo.', 109000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Syndra_0.jpg', 'Mid Master Vy', 'Syndra', 'MID', 'intermediate', 17, 4.0, 4.6, 760, 0, 0, 0, '14.10', JSON_ARRAY('Mid', 'Control Mage', 'Burst'), 'published'
  UNION ALL SELECT 'KaiSa Teamfight Positioning', 'Choose engage angles, evolve spikes and backline access for KaiSa ADC.', 129000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kaisa_0.jpg', 'Challenger Rin', 'KaiSa', 'ADC', 'intermediate', 21, 4.7, 4.9, 1780, 0, 0, 1, '14.10', JSON_ARRAY('ADC', 'Teamfight', 'Scaling'), 'published'
  UNION ALL SELECT 'Rakan Engage Timing', 'Create clean engage windows, peel correctly and chain crowd control with Rakan.', 79000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rakan_0.jpg', 'Support Pro Nam', 'Rakan', 'SUPPORT', 'intermediate', 15, 3.2, 4.7, 820, 0, 0, 0, '14.10', JSON_ARRAY('Support', 'Engage', 'Roaming'), 'published'
  UNION ALL SELECT 'Camille Split Push Blueprint', 'Win side lane trades, manage flanks and convert pressure into Baron control.', 149000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Camille_0.jpg', 'Top King Bao', 'Camille', 'TOP', 'advanced', 25, 5.8, 4.8, 1030, 0, 0, 1, '14.10', JSON_ARRAY('Top', 'Split Push', 'Flank'), 'published'
  UNION ALL SELECT 'Nidalee Invade Patterns', 'Use early pressure, spear angles and camp sequencing for aggressive jungle games.', 159000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nidalee_0.jpg', 'Jungle Huy', 'Nidalee', 'JUNGLE', 'advanced', 26, 6.0, 4.5, 690, 0, 0, 0, '14.10', JSON_ARRAY('Jungle', 'Invade', 'Mechanics'), 'published'
  UNION ALL SELECT 'Orianna Teamfight Fundamentals', 'Build ball control, wave priority and objective fight setups with Orianna.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Orianna_0.jpg', 'Coach Zen', 'Orianna', 'MID', 'beginner', 12, 2.9, 4.6, 570, 1, 1, 0, '14.10', JSON_ARRAY('Mid', 'Teamfight', 'Beginner'), 'published'
  UNION ALL SELECT 'Aphelios Weapon Rotation', 'Understand weapon planning, lane trading and late game damage windows.', 169000, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aphelios_0.jpg', 'ADC Theo', 'Aphelios', 'ADC', 'advanced', 30, 7.1, 4.7, 920, 0, 0, 0, '14.10', JSON_ARRAY('ADC', 'Mechanics', 'Scaling'), 'published'
  UNION ALL SELECT 'Braum Defensive Support', 'Protect carries, block key spells and punish engage with Braum.', 0, 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Braum_0.jpg', 'Coach Linh', 'Braum', 'SUPPORT', 'beginner', 10, 2.4, 4.4, 430, 1, 0, 0, '14.10', JSON_ARRAY('Support', 'Peel', 'Beginner'), 'published'
) AS new_courses
WHERE NOT EXISTS (
  SELECT 1 FROM courses WHERE courses.title = new_courses.title
);

UPDATE courses SET description = 'Master farming, trading, positioning and turning bot lane leads into wins.' WHERE title = 'ADC Fundamentals: Carry Every Fight';
UPDATE courses SET description = 'Learn how to survive lane and explode in late game teamfights with Jinx.' WHERE title = 'Jinx Late Game Hypercarry';
UPDATE courses SET description = 'Jungle routes, gank timing and early pressure patterns for Lee Sin.' WHERE title = 'Lee Sin Jungle Tempo';
UPDATE courses SET description = 'Core trading rules, wave control and snowball fundamentals for top lane.' WHERE title = 'Top Lane Trading Basics';
UPDATE courses SET description = 'Optimize wave timing, roam windows and pick combos with Ahri.' WHERE title = 'Ahri Roaming Blueprint';
UPDATE courses SET description = 'Vision setup, river control and clean engage timing for support players.' WHERE title = 'Support Vision Masterclass';
UPDATE courses SET description = 'Practice combos, wave management and fight selection with Yasuo.' WHERE title = 'Yasuo Mechanics Lab';
UPDATE courses SET description = 'Build stacking habits, positioning discipline and late game damage output with Smolder.' WHERE title = 'Smolder Scaling ADC';
UPDATE courses SET description = 'Find isolation angles, control objectives and snowball games with Kha''Zix.' WHERE title = 'Kha''Zix Isolation Jungle';
UPDATE courses SET description = 'Read waves, choose all-in angles and peel teamfights with Leona.' WHERE title = 'Leona Engage Support';
UPDATE courses SET description = 'Split push decisions, teleport management and 1v1 winning patterns with Fiora.' WHERE title = 'Fiora Split Push System';
UPDATE courses SET description = 'Learn poke, sustain and basic fight setup patterns with Nami.' WHERE title = 'Nami Lane Control Free Course';

CREATE TABLE IF NOT EXISTS items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  price INT DEFAULT 0,
  image_url VARCHAR(500),
  description TEXT,
  is_visible TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_items_visible (is_visible)
);

CREATE TABLE IF NOT EXISTS runes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(50),
  description TEXT,
  image_url VARCHAR(500),
  tree ENUM('Precision','Domination','Sorcery','Resolve','Inspiration') NOT NULL,
  is_visible TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_runes_tree (tree),
  INDEX idx_runes_visible (is_visible)
);

CREATE TABLE IF NOT EXISTS post_categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(300) NOT NULL,
  slug VARCHAR(300) NOT NULL UNIQUE,
  thumbnail_url VARCHAR(500),
  content LONGTEXT,
  category_id INT,
  author_id INT,
  tags JSON,
  views INT DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('draft','published','hidden') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_posts_status (status),
  INDEX idx_posts_category (category_id),
  INDEX idx_posts_author (author_id),
  CONSTRAINT fk_posts_category
    FOREIGN KEY (category_id) REFERENCES post_categories(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  CONSTRAINT fk_posts_author
    FOREIGN KEY (author_id) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS vouchers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) NOT NULL UNIQUE,
  type ENUM('percent','fixed') NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  min_order DECIMAL(10,2) DEFAULT 0,
  max_uses INT DEFAULT 100,
  used_count INT DEFAULT 0,
  start_date DATE,
  end_date DATE,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_vouchers_active (is_active)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_code VARCHAR(50) NOT NULL UNIQUE,
  user_id INT,
  course_id INT,
  original_price DECIMAL(10,2),
  discount_amount DECIMAL(10,2) DEFAULT 0,
  final_price DECIMAL(10,2),
  voucher_id INT NULL,
  status ENUM('pending','paid','cancelled','refunded') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_orders_status (status),
  INDEX idx_orders_user (user_id),
  INDEX idx_orders_course (course_id),
  INDEX idx_orders_created_at (created_at),
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  CONSTRAINT fk_orders_course
    FOREIGN KEY (course_id) REFERENCES courses(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  CONSTRAINT fk_orders_voucher
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS payment_transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT,
  transaction_code VARCHAR(100),
  method ENUM('vnpay','momo','bank_transfer','demo') DEFAULT 'demo',
  amount DECIMAL(10,2),
  status ENUM('success','pending','failed') DEFAULT 'pending',
  note TEXT,
  paid_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_payment_transactions_method (method),
  INDEX idx_payment_transactions_status (status),
  CONSTRAINT fk_payment_transactions_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS banners (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  image_url VARCHAR(500),
  link_url VARCHAR(500),
  position VARCHAR(50),
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_banners_active (is_active),
  INDEX idx_banners_position (position)
);

ALTER TABLE course_reviews
  ADD COLUMN status ENUM('pending','approved','rejected') DEFAULT 'pending';

ALTER TABLE course_comments
  ADD COLUMN status ENUM('visible','hidden') DEFAULT 'visible';

ALTER TABLE course_lessons
  ADD COLUMN status ENUM('draft','published','hidden') DEFAULT 'published';

INSERT INTO course_categories (name, slug) VALUES
  ('ADC Academy', 'adc-academy'),
  ('Jungle Pathing', 'jungle-pathing'),
  ('Macro & Vision', 'macro-vision')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO post_categories (name, slug) VALUES
  ('Meta Updates', 'meta-updates'),
  ('Patch Notes', 'patch-notes'),
  ('Champion Guides', 'champion-guides')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO users (username, email, password_hash, role, status, avatar_url)
VALUES
  ('admin1', 'admin@lolguide.local', '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq', 'admin', 'active', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/588.png'),
  ('coach_adc', 'coach.adc@lolguide.local', '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq', 'instructor', 'active', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/589.png'),
  ('coach_jungle', 'coach.jungle@lolguide.local', '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq', 'instructor', 'active', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/590.png'),
  ('student_alpha', 'student.alpha@lolguide.local', '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq', 'student', 'active', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/591.png'),
  ('student_beta', 'student.beta@lolguide.local', '$2a$10$Tqf2uXMfVSEHzj3R2y.aU.eujHeUNrHcH7OwbX4j48Yq0tM/uH.Hq', 'student', 'active', 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/profileicon/592.png')
ON DUPLICATE KEY UPDATE role = VALUES(role), status = VALUES(status), avatar_url = VALUES(avatar_url);

INSERT INTO items (name, price, image_url, description) VALUES
  ('Infinity Edge', 3450, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3031.png', 'Critical strike damage spike for marksmen.'),
  ('Kraken Slayer', 3100, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/6672.png', 'Sustained DPS item for repeated attacks.'),
  ('Bloodthirster', 3400, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3072.png', 'Lifesteal and shield for carries.'),
  ('Zhonya Hourglass', 3250, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3157.png', 'Stasis defensive tool for mages.'),
  ('Black Cleaver', 3000, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3071.png', 'Armor shred for fighters.'),
  ('Luden Companion', 2900, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/6655.png', 'Burst mage item with wave clear.'),
  ('Sterak Gage', 3200, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3053.png', 'Bruiser survivability item.'),
  ('Rabadon Deathcap', 3600, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3089.png', 'Large ability power multiplier.'),
  ('Guardian Angel', 3200, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3026.png', 'Revive for late game carries.'),
  ('Redemption', 2300, 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3107.png', 'Support healing active.')
ON DUPLICATE KEY UPDATE price = VALUES(price), image_url = VALUES(image_url);

INSERT INTO runes (name, role, description, image_url, tree) VALUES
  ('Lethal Tempo', 'Keystone', 'Attack speed keystone for long fights.', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png', 'Precision'),
  ('Conqueror', 'Keystone', 'Stacking adaptive force for extended combat.', 'https://ddragon.canisback.com/img/perk-images/Styles/Precision/Conqueror/Conqueror.png', 'Precision'),
  ('Electrocute', 'Keystone', 'Burst damage for short trades.', 'https://ddragon.canisback.com/img/perk-images/Styles/Domination/Electrocute/Electrocute.png', 'Domination'),
  ('Arcane Comet', 'Keystone', 'Poke damage for mages.', 'https://ddragon.canisback.com/img/perk-images/Styles/Sorcery/ArcaneComet/ArcaneComet.png', 'Sorcery'),
  ('Glacial Augment', 'Keystone', 'Utility slow for setup supports.', 'https://ddragon.canisback.com/img/perk-images/Styles/Inspiration/GlacialAugment/GlacialAugment.png', 'Inspiration')
ON DUPLICATE KEY UPDATE role = VALUES(role), tree = VALUES(tree);

INSERT INTO vouchers (code, type, value, min_order, max_uses, used_count, start_date, end_date, is_active)
VALUES
  ('WELCOME20', 'percent', 20, 50000, 100, 5, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 60 DAY), 1),
  ('ADC50000', 'fixed', 50000, 100000, 50, 3, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 45 DAY), 1),
  ('PRO10', 'percent', 10, 0, 200, 12, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 90 DAY), 1)
ON DUPLICATE KEY UPDATE value = VALUES(value), is_active = VALUES(is_active);

INSERT INTO banners (title, image_url, link_url, position, is_active, sort_order)
VALUES
  ('Season 16 Jungle Essentials', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg', '/courses', 'course_hero', 1, 1),
  ('ADC Macro Masterclass', 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg', '/courses?lane=ADC', 'home_hero', 1, 2);
