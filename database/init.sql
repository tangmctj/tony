-- 上海思创网络科技有限公司官网初始化脚本（MySQL 8.0）
CREATE DATABASE IF NOT EXISTS sinostrong_official DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sinostrong_official;

DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS news_items;
DROP TABLE IF EXISTS service_items;
DROP TABLE IF EXISTS site_sections;
DROP TABLE IF EXISTS admins;

CREATE TABLE admins (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(64) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE site_sections (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  section_key VARCHAR(64) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  subtitle VARCHAR(255),
  content TEXT,
  image_url VARCHAR(500),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE service_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description VARCHAR(500),
  icon VARCHAR(120),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE news_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(300) NOT NULL,
  summary VARCHAR(500),
  content LONGTEXT NOT NULL,
  cover_image VARCHAR(500),
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  published_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE contact_messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  company VARCHAR(200),
  email VARCHAR(150),
  phone VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 默认管理员：admin / Admin@123
INSERT INTO admins(username, password_hash, display_name)
VALUES ('admin', 'Admin@123', '系统管理员');

INSERT INTO site_sections(section_key, title, subtitle, content, image_url, sort_order) VALUES
('hero', '构建企业数字竞争力', '以上海为核心，服务全国企业数字化升级', '上海思创网络科技有限公司专注企业官网建设、品牌传播和系统开发，为客户提供从策划到交付的一站式服务。', NULL, 1),
('about', '以技术与创意驱动增长', 'SINOSTRONG NETWORK', '我们是一家聚焦企业互联网化建设的技术服务公司，擅长官网定制、营销型页面、CRM/ERP集成与运维支持。', NULL, 2),
('contact', '快速响应，长期服务', '欢迎咨询合作', '如果您希望打造更具转化力的企业官网或行业平台，可随时通过官网表单提交需求。', NULL, 3);

INSERT INTO service_items(title, description, icon, sort_order) VALUES
('高端品牌官网建设', '面向集团与成长型企业，提供品牌调性统一、可持续运营的官网系统。', 'website', 1),
('营销型专题与落地页', '围绕投放和转化设计互动页面，提升线索获取效率。', 'marketing', 2),
('企业系统定制开发', '支持会员系统、订单流程、CRM/ERP对接等业务系统建设。', 'system', 3),
('云部署与运维服务', '提供上线部署、可用性保障、监控告警与持续迭代支持。', 'ops', 4);

INSERT INTO news_items(title, summary, content, cover_image, is_published, published_at) VALUES
('思创网络发布制造业数字营销解决方案', '聚焦工业企业线索获取难题，打造一体化官网与内容运营模型。', '方案结合官网改版、SEO优化和私域承接流程，已在多家客户实践落地。', NULL, 1, NOW()),
('上海思创网络完成某上市公司官网升级项目', '新版官网实现多语言支持及集团子站统一管理。', '项目涵盖视觉焕新、内容治理和CDN加速，显著提升品牌传播效率。', NULL, 1, DATE_SUB(NOW(), INTERVAL 5 DAY));
