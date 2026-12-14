SET NAMES utf8mb4;
-- ----------------------------
-- Table structure for mac_actor
-- ----------------------------
DROP TABLE IF EXISTS `mac_actor`;
CREATE TABLE `mac_actor` (
  `actor_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '演员ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '分类ID',
  `type_id_1` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '一级分类ID',
  `actor_name` varchar(255) NOT NULL DEFAULT '' COMMENT '演员姓名',
  `actor_en` varchar(255) NOT NULL DEFAULT '' COMMENT '演员英文名',
  `actor_alias` varchar(255) NOT NULL DEFAULT ''  COMMENT '别名',
  `actor_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:1启用0禁用',
  `actor_lock` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '锁定:1锁定0未锁',
  `actor_letter` char(1) NOT NULL DEFAULT ''  COMMENT '首字母',
  `actor_sex` char(1) NOT NULL DEFAULT '' COMMENT '性别',
  `actor_color` varchar(6) NOT NULL DEFAULT ''  COMMENT '标题颜色',
  `actor_pic` varchar(1024) NOT NULL DEFAULT ''  COMMENT '头像图片',
  `actor_blurb` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `actor_remarks` varchar(100) NOT NULL DEFAULT ''  COMMENT '备注',
  `actor_area` varchar(20) NOT NULL DEFAULT '' COMMENT '地区',
  `actor_height` varchar(10) NOT NULL DEFAULT ''  COMMENT '身高',
  `actor_weight` varchar(10) NOT NULL DEFAULT ''  COMMENT '体重',
  `actor_birthday` varchar(10) NOT NULL DEFAULT ''  COMMENT '生日',
  `actor_birtharea` varchar(20) NOT NULL DEFAULT '' COMMENT '出生地',
  `actor_blood` varchar(10) NOT NULL DEFAULT ''  COMMENT '血型',
  `actor_starsign` varchar(10) NOT NULL DEFAULT '' COMMENT '星座',
  `actor_school` varchar(20) NOT NULL DEFAULT '' COMMENT '毕业院校',
  `actor_works` varchar(255) NOT NULL DEFAULT '' COMMENT '代表作',
  `actor_tag` varchar(255) NOT NULL DEFAULT '' COMMENT '标签',
  `actor_class` varchar(255) NOT NULL DEFAULT '' COMMENT '分类别名',
  `actor_level` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐等级',
  `actor_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  `actor_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间戳',
  `actor_time_hits` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后点击时间戳',
  `actor_time_make` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '生成时间戳',
  `actor_hits` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总点击量',
  `actor_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '日点击量',
  `actor_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '周点击量',
  `actor_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '月点击量',
  `actor_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0' COMMENT '评分',
  `actor_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总评分',
  `actor_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '评分人数',
  `actor_up` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '顶数',
  `actor_down` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '踩数',
  `actor_tpl` varchar(30) NOT NULL DEFAULT '' COMMENT '自定义模板',
  `actor_jumpurl` varchar(150) NOT NULL DEFAULT '' COMMENT '跳转链接',
  `actor_content` mediumtext NOT NULL  COMMENT '详细介绍',
  PRIMARY KEY (`actor_id`),
  KEY `type_id` (`type_id`) USING BTREE,
  KEY `type_id_1` (`type_id_1`) USING BTREE,
  KEY `actor_name` (`actor_name`(191)) USING BTREE,
  KEY `actor_en` (`actor_en`(191)) USING BTREE,
  KEY `actor_letter` (`actor_letter`) USING BTREE,
  KEY `actor_level` (`actor_level`) USING BTREE,
  KEY `actor_time` (`actor_time`) USING BTREE,
  KEY `actor_time_add` (`actor_time_add`) USING BTREE,
  KEY `actor_sex` (`actor_sex`),
  KEY `actor_area` (`actor_area`),
  KEY `actor_up` (`actor_up`),
  KEY `actor_down` (`actor_down`),
  KEY `actor_tag` (`actor_tag`(191)),
  KEY `actor_class` (`actor_class`(191)),
  KEY `actor_score` (`actor_score`),
  KEY `actor_score_all` (`actor_score_all`),
  KEY `actor_score_num` (`actor_score_num`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='演员/明星表';

-- ----------------------------
-- Table structure for mac_admin
-- ----------------------------
DROP TABLE IF EXISTS `mac_admin`;
CREATE TABLE `mac_admin` (
  `admin_id` smallint(6) unsigned NOT NULL AUTO_INCREMENT COMMENT '管理员ID',
  `admin_name` varchar(30) NOT NULL DEFAULT '' COMMENT '登录名',
  `admin_pwd` varchar(255) NOT NULL DEFAULT '' COMMENT '密码哈希',
  `admin_random` char(32) NOT NULL DEFAULT '' COMMENT '密码盐值',
  `admin_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态:1启用0禁用',
  `admin_auth` mediumtext NOT NULL COMMENT '权限节点',
  `admin_login_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '本次登录时间戳',
  `admin_login_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '本次登录IP',
  `admin_login_num` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '登录次数',
  `admin_last_login_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '上次登录时间戳',
  `admin_last_login_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '上次登录IP',
  PRIMARY KEY (`admin_id`),
  KEY `admin_name` (`admin_name`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='管理员表';

-- ----------------------------
-- Table structure for mac_annex
-- ----------------------------
DROP TABLE IF EXISTS `mac_annex`;
CREATE TABLE `mac_annex` (
  `annex_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '附件ID',
  `annex_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '上传时间戳',
  `annex_file` varchar(255) NOT NULL DEFAULT '' COMMENT '文件路径',
  `annex_size` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '文件大小(字节)',
  `annex_type` varchar(8) NOT NULL DEFAULT '' COMMENT '文件MIME类型',
  PRIMARY KEY (`annex_id`),
  KEY `annex_time` (`annex_time`),
  KEY `annex_file` (`annex_file`(191)),
  KEY `annex_type` (`annex_type`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='附件表';

-- ----------------------------
-- Table structure for mac_art
-- ----------------------------
DROP TABLE IF EXISTS `mac_art`;
CREATE TABLE `mac_art` (
  `art_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '文章ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '分类ID',
  `type_id_1` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '一级分类ID',
  `group_id` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '用户组权限ID',
  `art_name` varchar(255) NOT NULL DEFAULT ''  COMMENT '文章标题',
  `art_sub` varchar(255) NOT NULL DEFAULT ''  COMMENT '副标题',
  `art_en` varchar(255) NOT NULL DEFAULT ''  COMMENT '英文标题',
  `art_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:1启用0禁用',
  `art_letter` char(1) NOT NULL DEFAULT ''  COMMENT '首字母',
  `art_color` varchar(6) NOT NULL DEFAULT ''  COMMENT '标题颜色',
  `art_from` varchar(30) NOT NULL DEFAULT ''  COMMENT '来源',
  `art_author` varchar(30) NOT NULL DEFAULT ''  COMMENT '作者',
  `art_tag` varchar(100) NOT NULL DEFAULT ''  COMMENT '标签',
  `art_class` varchar(255) NOT NULL DEFAULT ''  COMMENT '分类别名',
  `art_pic` varchar(1024) NOT NULL DEFAULT ''  COMMENT '封面图',
  `art_pic_thumb` varchar(1024) NOT NULL DEFAULT ''  COMMENT '缩略图',
  `art_pic_slide` varchar(1024) NOT NULL DEFAULT ''  COMMENT '轮播图',
  `art_pic_screenshot` mediumtext COMMENT '截图',
  `art_blurb` varchar(255) NOT NULL DEFAULT ''  COMMENT '简介',
  `art_remarks` varchar(100) NOT NULL DEFAULT ''  COMMENT '备注',
  `art_jumpurl` varchar(150) NOT NULL DEFAULT ''  COMMENT '跳转链接',
  `art_tpl` varchar(30) NOT NULL DEFAULT ''  COMMENT '自定义模板',
  `art_level` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐等级',
  `art_lock` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '阅读权限:0免登录>0需用户组',
  `art_points` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '阅读所需积分',
  `art_points_detail` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '详情所需积分',
  `art_up` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '顶数',
  `art_down` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '踩数',
  `art_hits` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总点击量',
  `art_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '日点击量',
  `art_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '周点击量',
  `art_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '月点击量',
  `art_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '更新时间戳',
  `art_time_add` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '添加时间戳',
  `art_time_hits` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '最后点击时间戳',
  `art_time_make` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '生成时间戳',
  `art_recycle_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '回收站时间戳',
  `art_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0'  COMMENT '评分',
  `art_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总评分',
  `art_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '评分人数',
  `art_rel_art` varchar(255) NOT NULL DEFAULT ''  COMMENT '相关文章',
  `art_rel_vod` varchar(255) NOT NULL DEFAULT ''  COMMENT '相关视频',
  `art_pwd` varchar(10) NOT NULL DEFAULT ''  COMMENT '访问密码',
  `art_pwd_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '密码跳转链接',
  `art_title` longtext NOT NULL  COMMENT 'SEO标题',
  `art_note` longtext NOT NULL  COMMENT 'SEO关键词',
  `art_content` longtext NOT NULL  COMMENT '正文内容',
  PRIMARY KEY (`art_id`),
  KEY `type_id` (`type_id`) USING BTREE,
  KEY `type_id_1` (`type_id_1`) USING BTREE,
  KEY `art_level` (`art_level`) USING BTREE,
  KEY `art_hits` (`art_hits`) USING BTREE,
  KEY `art_time` (`art_time`) USING BTREE,
  KEY `art_letter` (`art_letter`) USING BTREE,
  KEY `art_down` (`art_down`) USING BTREE,
  KEY `art_up` (`art_up`) USING BTREE,
  KEY `art_tag` (`art_tag`) USING BTREE,
  KEY `art_name` (`art_name`(191)) USING BTREE,
  KEY `art_enn` (`art_en`(191)) USING BTREE,
  KEY `art_hits_day` (`art_hits_day`) USING BTREE,
  KEY `art_hits_week` (`art_hits_week`) USING BTREE,
  KEY `art_hits_month` (`art_hits_month`) USING BTREE,
  KEY `art_time_add` (`art_time_add`) USING BTREE,
  KEY `art_time_make` (`art_time_make`) USING BTREE,
  KEY `art_lock` (`art_lock`),
  KEY `art_score` (`art_score`),
  KEY `art_score_all` (`art_score_all`),
  KEY `art_score_num` (`art_score_num`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='文章表';

-- ----------------------------
-- Table structure for mac_manga
-- ----------------------------
DROP TABLE IF EXISTS `mac_manga`;
CREATE TABLE `mac_manga` (
  `manga_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '漫画ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '主分类ID',
  `type_id_1` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '副分类ID',
  `group_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '会员组ID',
  `manga_name` varchar(255) NOT NULL DEFAULT '' COMMENT '漫画名称',
  `manga_sub` varchar(255) NOT NULL DEFAULT '' COMMENT '副标题',
  `manga_en` varchar(255) NOT NULL DEFAULT '' COMMENT '英文名',
  `manga_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态(0=锁定,1=正常)',
  `manga_letter` char(1) NOT NULL DEFAULT '' COMMENT '首字母',
  `manga_color` varchar(6) NOT NULL DEFAULT '' COMMENT '标题颜色',
  `manga_from` varchar(30) NOT NULL DEFAULT '' COMMENT '来源',
  `manga_author` varchar(255) NOT NULL DEFAULT '' COMMENT '作者',
  `manga_tag` varchar(100) NOT NULL DEFAULT '' COMMENT '标签',
  `manga_class` varchar(255) NOT NULL DEFAULT '' COMMENT '扩展分类',
  `manga_pic` varchar(1024) NOT NULL DEFAULT '' COMMENT '封面图',
  `manga_pic_thumb` varchar(1024) NOT NULL DEFAULT '' COMMENT '封面缩略图',
  `manga_pic_slide` varchar(1024) NOT NULL DEFAULT '' COMMENT '封面幻灯图',
  `manga_pic_screenshot` mediumtext DEFAULT NULL COMMENT '内容截图',
  `manga_blurb` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `manga_remarks` varchar(100) NOT NULL DEFAULT '' COMMENT '备注(例如：更新至xx话)',
  `manga_jumpurl` varchar(150) NOT NULL DEFAULT '' COMMENT '跳转URL',
  `manga_tpl` varchar(30) NOT NULL DEFAULT '' COMMENT '独立模板',
  `manga_level` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '推荐级别',
  `manga_lock` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '锁定状态(0=未锁,1=已锁)',
  `manga_points` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '点播所需积分',
  `manga_points_detail` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '每章所需积分',
  `manga_up` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '顶数',
  `manga_down` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '踩数',
  `manga_hits` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总点击数',
  `manga_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '日点击数',
  `manga_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '周点击数',
  `manga_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '月点击数',
  `manga_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  `manga_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间',
  `manga_time_hits` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '点击时间',
  `manga_time_make` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '生成时间',
  `manga_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0' COMMENT '平均评分',
  `manga_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总评分',
  `manga_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '评分次数',
  `manga_rel_manga` varchar(255) NOT NULL DEFAULT '' COMMENT '关联漫画',
  `manga_rel_vod` varchar(255) NOT NULL DEFAULT '' COMMENT '关联视频',
  `manga_pwd` varchar(10) NOT NULL DEFAULT '' COMMENT '访问密码',
  `manga_pwd_url` varchar(255) NOT NULL DEFAULT '' COMMENT '密码跳转URL',
  `manga_content` longtext DEFAULT NULL COMMENT '详细介绍',
  `manga_serial` varchar(20) NOT NULL DEFAULT '0' COMMENT '连载状态(文字)',
  `manga_total` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总章节数',
  `manga_chapter_from` varchar(255) NOT NULL DEFAULT '' COMMENT '章节来源',
  `manga_chapter_url` longtext DEFAULT NULL COMMENT '章节URL列表',
  `manga_last_update_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后更新时间戳',
  `manga_age_rating` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '年龄分级(0=全年龄,1=12+,2=18+)',
  `manga_orientation` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '阅读方向(1=左到右,2=右到左,3=垂直)',
  `manga_is_vip` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否VIP(0=否,1=是)',
  `manga_copyright_info` varchar(255) NOT NULL DEFAULT '' COMMENT '版权信息',
  `manga_recycle_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '回收站时间戳，0=正常',
  PRIMARY KEY (`manga_id`),
  KEY `type_id` (`type_id`) USING BTREE,
  KEY `type_id_1` (`type_id_1`) USING BTREE,
  KEY `manga_level` (`manga_level`) USING BTREE,
  KEY `manga_hits` (`manga_hits`) USING BTREE,
  KEY `manga_time` (`manga_time`) USING BTREE,
  KEY `manga_letter` (`manga_letter`) USING BTREE,
  KEY `manga_down` (`manga_down`) USING BTREE,
  KEY `manga_up` (`manga_up`) USING BTREE,
  KEY `manga_tag` (`manga_tag`) USING BTREE,
  KEY `manga_name` (`manga_name`(191)) USING BTREE,
  KEY `manga_en` (`manga_en`(191)) USING BTREE,
  KEY `manga_hits_day` (`manga_hits_day`) USING BTREE,
  KEY `manga_hits_week` (`manga_hits_week`) USING BTREE,
  KEY `manga_hits_month` (`manga_hits_month`) USING BTREE,
  KEY `manga_time_add` (`manga_time_add`) USING BTREE,
  KEY `manga_time_make` (`manga_time_make`) USING BTREE,
  KEY `manga_lock` (`manga_lock`),
  KEY `manga_score` (`manga_score`),
  KEY `manga_score_all` (`manga_score_all`),
  KEY `manga_score_num` (`manga_score_num`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='漫画表';

-- ----------------------------
-- Table structure for mac_card
-- ----------------------------
DROP TABLE IF EXISTS `mac_card`;
CREATE TABLE `mac_card` (
  `card_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '卡密ID',
  `card_no` varchar(16) NOT NULL DEFAULT ''  COMMENT '卡号',
  `card_pwd` varchar(8) NOT NULL DEFAULT ''  COMMENT '卡密密码',
  `card_money` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '面值金额',
  `card_points` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '面值积分',
  `card_use_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '使用状态:0未用1已用',
  `card_sale_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '销售状态:0未售1已售',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '使用者ID',
  `card_add_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '生成时间戳',
  `card_use_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '使用时间戳',
  PRIMARY KEY (`card_id`),
  KEY `user_id` (`user_id`) USING BTREE,
  KEY `card_add_time` (`card_add_time`) USING BTREE,
  KEY `card_use_time` (`card_use_time`) USING BTREE,
  KEY `card_no` (`card_no`),
  KEY `card_pwd` (`card_pwd`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='充值卡密表';

-- ----------------------------
-- Table structure for mac_cash
-- ----------------------------
DROP TABLE IF EXISTS `mac_cash`;
CREATE TABLE `mac_cash` (
  `cash_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '提现ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `cash_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:0待审1通过2拒绝',
  `cash_points` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '提现积分',
  `cash_money` decimal(12,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '提现金额',
  `cash_bank_name` varchar(60) NOT NULL DEFAULT '' COMMENT '开户银行',
  `cash_bank_no` varchar(30) NOT NULL DEFAULT '' COMMENT '银行卡号',
  `cash_payee_name` varchar(30) NOT NULL DEFAULT '' COMMENT '收款人姓名',
  `cash_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '申请时间戳',
  `cash_time_audit` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '审核时间戳',
  PRIMARY KEY (`cash_id`),
  KEY `user_id` (`user_id`),
  KEY `cash_status` (`cash_status`) USING BTREE
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='提现申请表';

-- ----------------------------
-- Table structure for mac_mall_goods
-- ----------------------------
DROP TABLE IF EXISTS `mac_mall_goods`;
CREATE TABLE `mac_mall_goods` (
  `mall_goods_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '商品ID',
  `mall_goods_name` varchar(100) NOT NULL DEFAULT '' COMMENT '商品名称',
  `mall_goods_type` varchar(20) NOT NULL DEFAULT '' COMMENT '商品类型',
  `mall_goods_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '兑换所需积分',
  `mall_goods_stock` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '库存',
  `mall_goods_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态:1上架0下架',
  `mall_goods_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `mall_goods_ext` mediumtext NOT NULL COMMENT '扩展信息(JSON)',
  `mall_goods_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间戳',
  `mall_goods_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`mall_goods_id`),
  KEY `mall_goods_type` (`mall_goods_type`),
  KEY `mall_goods_status` (`mall_goods_status`),
  KEY `mall_goods_sort` (`mall_goods_sort`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='积分商城商品表';

-- ----------------------------
-- Table structure for mac_mall_order
-- ----------------------------
DROP TABLE IF EXISTS `mac_mall_order`;
CREATE TABLE `mac_mall_order` (
  `mall_order_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '订单ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `mall_goods_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '商品ID',
  `mall_goods_name` varchar(100) NOT NULL DEFAULT '' COMMENT '商品名称快照',
  `mall_goods_type` varchar(20) NOT NULL DEFAULT '' COMMENT '商品类型快照',
  `mall_order_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '消耗积分',
  `mall_order_quantity` int(10) unsigned NOT NULL DEFAULT '1' COMMENT '数量',
  `mall_order_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态:0待处理1已发货2完成3取消',
  `mall_order_snapshot` mediumtext NOT NULL COMMENT '商品快照(JSON)',
  `mall_order_delivery` mediumtext NOT NULL COMMENT '发货信息',
  `mall_order_remarks` varchar(255) NOT NULL DEFAULT '' COMMENT '备注',
  `mall_order_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '下单时间戳',
  `mall_order_complete_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '完成时间戳',
  PRIMARY KEY (`mall_order_id`),
  KEY `user_id` (`user_id`),
  KEY `mall_goods_id` (`mall_goods_id`),
  KEY `mall_goods_type` (`mall_goods_type`),
  KEY `mall_order_status` (`mall_order_status`),
  KEY `mall_order_time` (`mall_order_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='积分商城订单表';

-- ----------------------------
-- Table structure for mac_coupon
-- ----------------------------
DROP TABLE IF EXISTS `mac_coupon`;
CREATE TABLE `mac_coupon` (
  `coupon_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '优惠券ID',
  `coupon_name` varchar(100) NOT NULL DEFAULT '' COMMENT '优惠券名称',
  `coupon_type` varchar(20) NOT NULL DEFAULT 'amount' COMMENT '类型:1满减2折扣',
  `coupon_value` decimal(10,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '面值/折扣值',
  `coupon_min_price` decimal(10,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '最低消费金额',
  `coupon_scene` varchar(20) NOT NULL DEFAULT 'all' COMMENT '使用场景',
  `coupon_target` mediumtext NOT NULL COMMENT '适用对象',
  `coupon_total` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发放总量',
  `coupon_received` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已领取数',
  `coupon_used` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已使用数',
  `coupon_per_user` int(10) unsigned NOT NULL DEFAULT '1' COMMENT '每人限领张数',
  `coupon_start_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '有效期开始时间戳',
  `coupon_end_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '有效期结束时间戳',
  `coupon_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态:1启用0停用',
  `coupon_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  PRIMARY KEY (`coupon_id`),
  KEY `coupon_time` (`coupon_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='优惠券模板表';

-- ----------------------------
-- Table structure for mac_coupon_user
-- ----------------------------
DROP TABLE IF EXISTS `mac_coupon_user`;
CREATE TABLE `mac_coupon_user` (
  `coupon_user_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `coupon_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '优惠券ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `coupon_user_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态:0未使用1已使用',
  `coupon_user_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '领取时间戳',
  `coupon_user_use_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '使用时间戳',
  `order_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关联订单ID',
  `order_code` varchar(30) NOT NULL DEFAULT '' COMMENT '关联订单号',
  PRIMARY KEY (`coupon_user_id`),
  UNIQUE KEY `uk_coupon_user` (`coupon_id`,`user_id`),
  KEY `order_code` (`order_code`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户优惠券领取记录表';

-- ----------------------------
-- Table structure for mac_seckill
-- ----------------------------
DROP TABLE IF EXISTS `mac_seckill`;
CREATE TABLE `mac_seckill` (
  `seckill_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '秒杀ID',
  `seckill_name` varchar(100) NOT NULL DEFAULT '' COMMENT '活动名称',
  `seckill_target_type` varchar(20) NOT NULL DEFAULT 'vip_group' COMMENT '目标类型:1积分商品',
  `seckill_target_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '目标商品ID',
  `seckill_target_long` varchar(10) NOT NULL DEFAULT 'month' COMMENT '限购数量',
  `seckill_origin_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '原价积分',
  `seckill_price_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '秒杀价积分',
  `seckill_total` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '秒杀总量',
  `seckill_sold` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已售数量',
  `seckill_per_user` int(10) unsigned NOT NULL DEFAULT '1' COMMENT '每人限购',
  `seckill_start_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '开始时间戳',
  `seckill_end_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '结束时间戳',
  `seckill_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态:1进行中0未开始/已结束',
  `seckill_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  PRIMARY KEY (`seckill_id`),
  KEY `seckill_time` (`seckill_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='秒杀活动表';

-- ----------------------------
-- Table structure for mac_seckill_user
-- ----------------------------
DROP TABLE IF EXISTS `mac_seckill_user`;
CREATE TABLE `mac_seckill_user` (
  `seckill_user_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `seckill_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '秒杀活动ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `order_code` varchar(30) NOT NULL DEFAULT '' COMMENT '订单号',
  `seckill_user_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '抢购时间戳',
  PRIMARY KEY (`seckill_user_id`),
  UNIQUE KEY `uk_seckill_user` (`seckill_id`,`user_id`),
  KEY `order_code` (`order_code`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='秒杀抢购记录表';

-- ----------------------------
-- Table structure for mac_cj_content
-- ----------------------------
DROP TABLE IF EXISTS `mac_cj_content`;
CREATE TABLE `mac_cj_content` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `nodeid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '采集节点ID',
  `status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态:0待处理1已处理',
  `url` char(255) NOT NULL COMMENT '采集源URL',
  `title` char(100) NOT NULL COMMENT '采集标题',
  `data` longtext NOT NULL COMMENT '采集数据(JSON)',
  PRIMARY KEY (`id`),
  KEY `nodeid` (`nodeid`),
  KEY `status` (`status`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci ROW_FORMAT=DYNAMIC COMMENT='采集内容临时表';

-- ----------------------------
-- Table structure for mac_cj_history
-- ----------------------------
DROP TABLE IF EXISTS `mac_cj_history`;
CREATE TABLE `mac_cj_history` (
  `md5` char(32) NOT NULL COMMENT '内容MD5去重标识',
  PRIMARY KEY (`md5`),
  KEY `md5` (`md5`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='采集历史记录表(md5去重)';

-- ----------------------------
-- Table structure for mac_cj_node
-- ----------------------------
DROP TABLE IF EXISTS `mac_cj_node`;
CREATE TABLE `mac_cj_node` (
  `nodeid` smallint(6) unsigned NOT NULL AUTO_INCREMENT COMMENT '节点ID',
  `name` varchar(20) NOT NULL COMMENT '节点名称',
  `lastdate` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后采集日期',
  `sourcecharset` varchar(8) NOT NULL COMMENT '源编码',
  `sourcetype` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '源类型',
  `urlpage` mediumtext NOT NULL COMMENT '列表页URL规则',
  `pagesize_start` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '列表起始页',
  `pagesize_end` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '列表结束页',
  `page_base` char(255) NOT NULL COMMENT '列表页URL基址',
  `par_num` tinyint(3) unsigned NOT NULL DEFAULT '1' COMMENT '分页参数',
  `url_contain` char(100) NOT NULL COMMENT 'URL包含规则',
  `url_except` char(100) NOT NULL COMMENT 'URL排除规则',
  `url_start` char(100) NOT NULL DEFAULT '' COMMENT '内容URL起始标记',
  `url_end` char(100) NOT NULL DEFAULT '' COMMENT '内容URL结束标记',
  `title_rule` char(100) NOT NULL COMMENT '标题规则',
  `title_html_rule` mediumtext NOT NULL COMMENT '标题HTML处理规则',
  `type_rule` char(100) NOT NULL COMMENT '分类规则',
  `type_html_rule` mediumtext NOT NULL COMMENT '分类HTML处理规则',
  `content_rule` char(100) NOT NULL COMMENT '内容规则',
  `content_html_rule` mediumtext NOT NULL COMMENT '内容HTML处理规则',
  `content_page_start` char(100) NOT NULL COMMENT '内容分页起始标记',
  `content_page_end` char(100) NOT NULL COMMENT '内容分页结束标记',
  `content_page_rule` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '内容分页规则',
  `content_page` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '内容分页数',
  `content_nextpage` char(100) NOT NULL COMMENT '下一页规则',
  `down_attachment` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '下载附件开关',
  `watermark` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '水印开关',
  `coll_order` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '采集排序',
  `customize_config` mediumtext NOT NULL COMMENT '自定义配置(JSON)',
  `program_config` mediumtext NOT NULL COMMENT '程序配置(JSON)',
  `mid` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '模型ID:1视频2文章8漫画',
  PRIMARY KEY (`nodeid`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci ROW_FORMAT=DYNAMIC COMMENT='采集节点配置表';

-- ----------------------------
-- Table structure for mac_collect
-- ----------------------------
DROP TABLE IF EXISTS `mac_collect`;
CREATE TABLE `mac_collect` (
  `collect_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '采集配置ID',
  `collect_name` varchar(30) NOT NULL DEFAULT ''  COMMENT '采集名称',
  `collect_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '采集接口URL',
  `collect_type` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '采集类型',
  `collect_mid` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '模型ID:1视频2文章8漫画',
  `collect_appid` varchar(30) NOT NULL DEFAULT ''  COMMENT '资源站APPID',
  `collect_appkey` varchar(30) NOT NULL DEFAULT ''  COMMENT '资源站APPKEY',
  `collect_param` varchar(100) NOT NULL DEFAULT ''  COMMENT '附加参数',
  `collect_filter` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '过滤规则',
  `collect_filter_from` varchar(255) NOT NULL DEFAULT ''  COMMENT '来源过滤',
  `collect_filter_year` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '采集时，过滤年份',
  `collect_opt` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '采集选项',
  `collect_sync_pic_opt` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '同步图片选项，0-跟随全局，1-开启，2-关闭',
  PRIMARY KEY (`collect_id`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='资源采集配置表';

-- ----------------------------
-- Table structure for mac_comment
-- ----------------------------
DROP TABLE IF EXISTS `mac_comment`;
CREATE TABLE `mac_comment` (
  `comment_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '评论ID',
  `comment_mid` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '模型ID:1视频2文章8漫画',
  `comment_rid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '内容ID',
  `comment_pid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '父评论ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '用户ID',
  `comment_status` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '状态:1显示0待审',
  `comment_name` varchar(60) NOT NULL DEFAULT ''  COMMENT '评论人昵称',
  `comment_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '评论IP',
  `comment_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '评论时间戳',
  `comment_content` varchar(255) NOT NULL DEFAULT '' COMMENT '评论内容',
  `comment_up` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '点赞数',
  `comment_down` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '踩数',
  `comment_reply` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '回复内容',
  `comment_report` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '举报数',
  PRIMARY KEY (`comment_id`),
  KEY `comment_mid` (`comment_mid`) USING BTREE,
  KEY `comment_rid` (`comment_rid`) USING BTREE,
  KEY `comment_time` (`comment_time`) USING BTREE,
  KEY `comment_pid` (`comment_pid`),
  KEY `user_id` (`user_id`),
  KEY `comment_reply` (`comment_reply`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='评论表';

-- ----------------------------
-- Table structure for mac_gbook
-- ----------------------------
DROP TABLE IF EXISTS `mac_gbook`;
CREATE TABLE `mac_gbook` (
  `gbook_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '留言ID',
  `gbook_rid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '关联内容ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '用户ID',
  `gbook_status` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '状态:1显示0待审',
  `gbook_name` varchar(60) NOT NULL DEFAULT ''  COMMENT '留言人昵称',
  `gbook_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '留言IP',
  `gbook_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '留言时间戳',
  `gbook_reply_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '回复时间戳',
  `gbook_content` varchar(255) NOT NULL DEFAULT ''  COMMENT '留言内容',
  `gbook_reply` varchar(255) NOT NULL DEFAULT ''  COMMENT '管理员回复',
  PRIMARY KEY (`gbook_id`),
  KEY `gbook_rid` (`gbook_rid`) USING BTREE,
  KEY `gbook_time` (`gbook_time`) USING BTREE,
  KEY `gbook_reply_time` (`gbook_reply_time`) USING BTREE,
  KEY `user_id` (`user_id`),
  KEY `gbook_reply` (`gbook_reply`(191))
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='留言板表';

-- ----------------------------
-- Table structure for mac_group
-- ----------------------------
DROP TABLE IF EXISTS `mac_group`;
CREATE TABLE `mac_group` (
  `group_id` smallint(6) NOT NULL AUTO_INCREMENT COMMENT '用户组ID',
  `group_name` varchar(30) NOT NULL DEFAULT ''  COMMENT '组名称',
  `group_status` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '状态:1启用0禁用',
  `group_type` mediumtext NOT NULL COMMENT '组类型:0默认1付费',
  `group_popedom` mediumtext NOT NULL COMMENT '权限JSON',
  `group_points_day` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '每日积分奖励',
  `group_points_week` smallint(6) NOT NULL DEFAULT '0'  COMMENT '每周积分奖励',
  `group_points_month` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '每月积分奖励',
  `group_points_year` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '每年积分奖励',
  `group_points_free` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '免费积分',
  `group_activity_points_day` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每日积分',
  `group_activity_points_week` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每周积分',
  `group_activity_points_month` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每月积分',
  `group_activity_points_year` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每年积分',
  `group_activity_start_time_day` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每日开始时间',
  `group_activity_start_time_week` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每周开始时间',
  `group_activity_start_time_month` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每月开始时间',
  `group_activity_start_time_year` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每年开始时间',
  `group_activity_end_time_day` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每日结束时间',
  `group_activity_end_time_week` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每周结束时间',
  `group_activity_end_time_month` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每月结束时间',
  `group_activity_end_time_year` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '活动每年结束时间',
  PRIMARY KEY (`group_id`),
  KEY `group_status` (`group_status`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户组表';

INSERT INTO `mac_group` (`group_id`,`group_name`,`group_status`,`group_type`,`group_popedom`,`group_points_day`,`group_points_week`,`group_points_month`,`group_points_year`,`group_points_free`,`group_activity_points_day`,`group_activity_points_week`,`group_activity_points_month`,`group_activity_points_year`,`group_activity_start_time_day`,`group_activity_start_time_week`,`group_activity_start_time_month`,`group_activity_start_time_year`,`group_activity_end_time_day`,`group_activity_end_time_week`,`group_activity_end_time_month`,`group_activity_end_time_year`) VALUES
('1','游客','1',',1,101,102,103,104,105,106,107,108,109,110,111,112,113,2,201,202,203,204,205,206,207,208,209,210,3,301,302,303,304,4,401,402,403,404,405,5,501,502,503,504,8,801,802,803,804,9,901,902,10,','{\"1\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"101\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"102\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"103\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"104\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"105\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"106\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"107\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"108\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"109\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"110\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"111\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"112\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"113\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"2\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"201\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"202\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"203\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"204\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"205\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"206\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"207\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"208\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"209\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"210\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"3\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"301\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"302\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"303\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"304\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"4\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"401\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"402\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"403\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"404\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"405\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"5\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"501\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"502\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"503\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"504\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"8\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"801\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"802\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"803\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"804\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"9\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"901\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"902\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"10\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"}}','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'),
('2','白银会员','1',',1,101,102,103,104,105,106,107,108,109,110,111,112,113,2,201,202,203,204,205,206,207,208,209,210,3,301,302,303,304,4,401,402,403,404,405,5,501,502,503,504,6,601,602,603,8,801,802,803,804,9,901,902,10,','{\"1\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"101\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"102\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"103\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"104\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"105\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"106\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"107\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"108\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"109\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"110\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"111\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"112\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"113\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"2\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"201\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"202\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"203\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"204\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"205\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"206\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"207\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"208\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"209\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"210\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"3\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"301\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"302\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"303\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"304\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"4\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"401\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"402\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"403\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"404\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"405\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"5\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"501\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"502\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"503\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"504\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"6\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"601\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"602\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"603\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"8\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"801\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"802\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"803\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"804\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"9\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"901\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"902\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"10\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"}}','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'),
('3','黄金会员','1',',1,101,102,103,104,105,106,107,108,109,110,111,112,113,2,201,202,203,204,205,206,207,208,209,210,3,301,302,303,304,4,401,402,403,404,405,5,501,502,503,504,6,601,602,603,7,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,8,801,802,803,804,9,901,902,10,','{\"1\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"101\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"102\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"103\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"104\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"105\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"106\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"107\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"108\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"109\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"110\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"111\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"112\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"113\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"2\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"201\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"202\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"203\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"204\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"205\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"206\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"207\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"208\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"209\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"210\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"3\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"301\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"302\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"303\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"304\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"4\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"401\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"402\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"403\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"404\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"405\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"5\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"501\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"502\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"503\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"504\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"6\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"601\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"602\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"603\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"7\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"701\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"702\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"703\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"704\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"705\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"706\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"707\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"708\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"709\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"710\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"711\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"712\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"713\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"714\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"715\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"716\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"717\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"718\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"719\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"720\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"721\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"722\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"723\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"724\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"725\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"726\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"727\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"728\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"8\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"801\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"802\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"803\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"804\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"9\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"901\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"902\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"},\"10\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\"}}','10','70','300','3600','0','8','56','240','2880','1793462400','1793462400','1793462400','1793462400','1830182400','1830182400','1830182400','1830182400');

-- ----------------------------
-- Table structure for mac_link
-- ----------------------------
DROP TABLE IF EXISTS `mac_link`;
CREATE TABLE `mac_link` (
  `link_id` smallint(6) unsigned NOT NULL AUTO_INCREMENT COMMENT '友链ID',
  `link_type` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '类型:1文字2图片',
  `link_name` varchar(60) NOT NULL DEFAULT ''  COMMENT '链接名称',
  `link_sort` smallint(6) NOT NULL DEFAULT '0'  COMMENT '排序',
  `link_add_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '添加时间戳',
  `link_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '修改时间戳',
  `link_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '链接地址',
  `link_logo` varchar(255) NOT NULL DEFAULT ''  COMMENT 'Logo图片',
  PRIMARY KEY (`link_id`),
  KEY `link_sort` (`link_sort`) USING BTREE,
  KEY `link_type` (`link_type`) USING BTREE,
  KEY `link_add_time` (`link_add_time`),
  KEY `link_time` (`link_time`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='友情链接表';

-- ----------------------------
-- Table structure for mac_msg
-- ----------------------------
DROP TABLE IF EXISTS `mac_msg`;
CREATE TABLE `mac_msg` (
  `msg_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '接收用户ID',
  `msg_type` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '消息类型',
  `msg_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态:0未读1已读',
  `msg_to` varchar(30) NOT NULL DEFAULT '' COMMENT '发送方标识',
  `msg_code` varchar(10) NOT NULL DEFAULT '' COMMENT '消息代码',
  `msg_content` varchar(255) NOT NULL DEFAULT '' COMMENT '消息内容',
  `msg_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发送时间戳',
  PRIMARY KEY (`msg_id`),
  KEY `msg_code` (`msg_code`),
  KEY `msg_time` (`msg_time`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='站内消息表';

-- ----------------------------
-- Table structure for mac_notify
-- ----------------------------
DROP TABLE IF EXISTS `mac_notify`;
CREATE TABLE `mac_notify` (
  `notify_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '通知ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID(0为全站广播)',
  `notify_type` varchar(20) NOT NULL DEFAULT '' COMMENT '通知类型',
  `notify_title` varchar(255) NOT NULL DEFAULT '' COMMENT '通知标题',
  `notify_content` mediumtext COMMENT '通知内容',
  `notify_read` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '已读状态',
  `notify_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发送时间戳',
  `notify_link` varchar(255) NOT NULL DEFAULT '' COMMENT '跳转链接',
  PRIMARY KEY (`notify_id`),
  KEY `user_read` (`user_id`,`notify_read`),
  KEY `notify_time` (`notify_time`),
  KEY `notify_type` (`notify_type`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='系统通知表';

-- ----------------------------
-- Table structure for mac_notify_read
-- ----------------------------
DROP TABLE IF EXISTS `mac_notify_read`;
CREATE TABLE `mac_notify_read` (
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `notify_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '通知ID',
  `read_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已读时间戳',
  PRIMARY KEY (`user_id`,`notify_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='通知已读记录表';

-- ----------------------------
-- Table structure for mac_push_subscription
-- ----------------------------
DROP TABLE IF EXISTS `mac_push_subscription`;
CREATE TABLE `mac_push_subscription` (
  `subscription_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '订阅ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `endpoint` varchar(512) NOT NULL DEFAULT '' COMMENT '推送端点URL',
  `p256dh` varchar(255) NOT NULL DEFAULT '' COMMENT 'P-256DH公钥',
  `auth` varchar(255) NOT NULL DEFAULT '' COMMENT '认证密钥',
  `user_agent` varchar(255) NOT NULL DEFAULT '' COMMENT '浏览器UA',
  `create_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `update_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`subscription_id`),
  UNIQUE KEY `user_endpoint` (`user_id`,`endpoint`(191))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Web Push 推送订阅表';

-- ----------------------------
-- Table structure for mac_push_queue
-- ----------------------------
DROP TABLE IF EXISTS `mac_push_queue`;
CREATE TABLE `mac_push_queue` (
  `queue_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '队列ID',
  `title` varchar(255) NOT NULL DEFAULT '' COMMENT '推送标题',
  `body` varchar(255) NOT NULL DEFAULT '' COMMENT '推送内容',
  `url` varchar(512) NOT NULL DEFAULT '' COMMENT '跳转链接',
  `icon` varchar(255) NOT NULL DEFAULT '' COMMENT '图标URL',
  `sent` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已发送数',
  `failed` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '失败数',
  `last_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后处理订阅ID',
  `status` tinyint(1) NOT NULL DEFAULT '0' COMMENT '状态:0待发1发送中2完成',
  `create_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `update_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`queue_id`),
  KEY `status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='Web Push 推送队列表';

-- ----------------------------
-- Table structure for mac_order
-- ----------------------------
DROP TABLE IF EXISTS `mac_order`;
CREATE TABLE `mac_order` (
  `order_id` int(10) unsigned NOT NULL AUTO_INCREMENT  COMMENT '订单ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '用户ID',
  `order_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:0未支付1已支付2已退款',
  `order_code` varchar(30) NOT NULL DEFAULT ''  COMMENT '订单号',
  `order_price` decimal(12,2) unsigned NOT NULL DEFAULT '0.00'  COMMENT '订单金额',
  `order_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '下单时间戳',
  `order_points` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '消耗积分',
  `order_pay_type` varchar(10) NOT NULL DEFAULT ''  COMMENT '支付方式',
  `order_pay_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '支付时间戳',
  `order_remarks` mediumtext NOT NULL  COMMENT '订单备注',
  PRIMARY KEY (`order_id`),
  KEY `order_code` (`order_code`) USING BTREE,
  KEY `user_id` (`user_id`) USING BTREE,
  KEY `order_time` (`order_time`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='订单表';

-- ----------------------------
-- Table structure for mac_plog
-- ----------------------------
DROP TABLE IF EXISTS `mac_plog`;
CREATE TABLE `mac_plog` (
  `plog_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `user_id_1` int(10) NOT NULL DEFAULT '0' COMMENT '关联用户ID(如邀请人)',
  `plog_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '类型:1充值2消费3奖励4提现',
  `plog_points` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '变动积分(正负)',
  `plog_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '时间戳',
  `plog_remarks` varchar(100) NOT NULL DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`plog_id`),
  KEY `user_id` (`user_id`),
  KEY `plog_type` (`plog_type`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户积分变动日志表';

-- ----------------------------
-- Table structure for mac_admin_audit_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_admin_audit_log`;
CREATE TABLE `mac_admin_audit_log` (
  `audit_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `admin_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '管理员ID',
  `admin_name` varchar(60) NOT NULL DEFAULT '' COMMENT '管理员名',
  `audit_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '操作时间戳',
  `audit_ip` varchar(45) NOT NULL DEFAULT '' COMMENT '操作IP',
  `audit_method` varchar(10) NOT NULL DEFAULT '' COMMENT '请求方法',
  `audit_route` varchar(128) NOT NULL DEFAULT '' COMMENT '路由',
  `audit_uri` varchar(2048) NOT NULL DEFAULT '' COMMENT '请求URI',
  `audit_http_code` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT 'HTTP状态码',
  `audit_payload` longtext COMMENT '请求参数(JSON)',
  PRIMARY KEY (`audit_id`),
  KEY `idx_admin_time` (`admin_id`,`audit_time`),
  KEY `idx_time` (`audit_time`),
  KEY `idx_route` (`audit_route`(64))
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='后台操作审计日志表';

-- ----------------------------
-- Table structure for mac_role
-- ----------------------------
DROP TABLE IF EXISTS `mac_role`;
CREATE TABLE `mac_role` (
  `role_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `role_rid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '关联分类ID',
  `role_name` varchar(255) NOT NULL DEFAULT ''  COMMENT '角色名称',
  `role_en` varchar(255) NOT NULL DEFAULT ''  COMMENT '英文名称',
  `role_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:1启用0禁用',
  `role_lock` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '锁定:1锁定0未锁',
  `role_letter` char(1) NOT NULL DEFAULT ''  COMMENT '首字母',
  `role_color` varchar(6) NOT NULL DEFAULT ''  COMMENT '标题颜色',
  `role_actor` varchar(255) NOT NULL DEFAULT ''  COMMENT '关联演员',
  `role_remarks` varchar(100) NOT NULL DEFAULT '' COMMENT '备注',
  `role_pic` varchar(1024) NOT NULL DEFAULT ''  COMMENT '头像',
  `role_sort` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '排序',
  `role_level` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐等级',
  `role_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '更新时间戳',
  `role_time_add` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '添加时间戳',
  `role_time_hits` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '最后点击时间戳',
  `role_time_make` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '生成时间戳',
  `role_hits` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总点击量',
  `role_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '日点击量',
  `role_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '周点击量',
  `role_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '月点击量',
  `role_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0' COMMENT '评分',
  `role_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总评分',
  `role_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '评分人数',
  `role_up` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '顶数',
  `role_down` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '踩数',
  `role_tpl` varchar(30) NOT NULL DEFAULT ''  COMMENT '自定义模板',
  `role_jumpurl` varchar(150) NOT NULL DEFAULT ''  COMMENT '跳转链接',
  `role_content` mediumtext NOT NULL   COMMENT '详细介绍',
  PRIMARY KEY (`role_id`),
  KEY `role_rid` (`role_rid`),
  KEY `role_name` (`role_name`(191)),
  KEY `role_en` (`role_en`(191)),
  KEY `role_letter` (`role_letter`),
  KEY `role_actor` (`role_actor`(191)),
  KEY `role_level` (`role_level`),
  KEY `role_time` (`role_time`),
  KEY `role_time_add` (`role_time_add`),
  KEY `role_score` (`role_score`),
  KEY `role_score_all` (`role_score_all`),
  KEY `role_score_num` (`role_score_num`),
  KEY `role_up` (`role_up`),
  KEY `role_down` (`role_down`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='角色表(角色/团体/艺人)';

-- ----------------------------
-- Table structure for mac_topic
-- ----------------------------
DROP TABLE IF EXISTS `mac_topic`;
CREATE TABLE `mac_topic` (
  `topic_id` smallint(6) unsigned NOT NULL AUTO_INCREMENT COMMENT '专题ID',
  `topic_name` varchar(255) NOT NULL DEFAULT ''  COMMENT '专题名称',
  `topic_en` varchar(255) NOT NULL DEFAULT ''  COMMENT '英文名称',
  `topic_sub` varchar(255) NOT NULL DEFAULT ''  COMMENT '副标题',
  `topic_status` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '状态:1启用0禁用',
  `topic_sort` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '排序',
  `topic_letter` char(1) NOT NULL DEFAULT ''  COMMENT '首字母',
  `topic_color` varchar(6) NOT NULL DEFAULT ''  COMMENT '标题颜色',
  `topic_tpl` varchar(30) NOT NULL DEFAULT ''  COMMENT '模板',
  `topic_type` varchar(255) NOT NULL DEFAULT ''  COMMENT '专题类型',
  `topic_pic` varchar(1024) NOT NULL DEFAULT '' COMMENT '封面图',
  `topic_pic_thumb` varchar(1024) NOT NULL DEFAULT '' COMMENT '缩略图',
  `topic_pic_slide` varchar(1024) NOT NULL DEFAULT '' COMMENT '轮播图',
  `topic_key` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO关键词',
  `topic_des` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO描述',
  `topic_title` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO标题',
  `topic_blurb` varchar(255) NOT NULL DEFAULT ''  COMMENT '简介',
  `topic_remarks` varchar(100) NOT NULL DEFAULT ''  COMMENT '备注',
  `topic_level` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐等级',
  `topic_up` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '顶数',
  `topic_down` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '踩数',
  `topic_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0'  COMMENT '评分',
  `topic_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总评分',
  `topic_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '评分人数',
  `topic_hits` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总点击量',
  `topic_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '日点击量',
  `topic_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '周点击量',
  `topic_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '月点击量',
  `topic_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '更新时间戳',
  `topic_time_add` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '添加时间戳',
  `topic_time_hits` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '最后点击时间戳',
  `topic_time_make` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '生成时间戳',
  `topic_tag` varchar(255) NOT NULL DEFAULT ''  COMMENT '标签',
  `topic_rel_vod` mediumtext NOT NULL COMMENT '关联视频ID串',
  `topic_rel_art` mediumtext NOT NULL COMMENT '关联文章ID串',
  `topic_content` mediumtext NOT NULL COMMENT '专题内容',
  `topic_extend` mediumtext NOT NULL COMMENT '扩展字段(JSON)',
  PRIMARY KEY (`topic_id`),
  KEY `topic_sort` (`topic_sort`) USING BTREE,
  KEY `topic_level` (`topic_level`) USING BTREE,
  KEY `topic_score` (`topic_score`) USING BTREE,
  KEY `topic_score_all` (`topic_score_all`) USING BTREE,
  KEY `topic_score_num` (`topic_score_num`) USING BTREE,
  KEY `topic_hits` (`topic_hits`) USING BTREE,
  KEY `topic_hits_day` (`topic_hits_day`) USING BTREE,
  KEY `topic_hits_week` (`topic_hits_week`) USING BTREE,
  KEY `topic_hits_month` (`topic_hits_month`) USING BTREE,
  KEY `topic_time_add` (`topic_time_add`) USING BTREE,
  KEY `topic_time` (`topic_time`) USING BTREE,
  KEY `topic_time_hits` (`topic_time_hits`) USING BTREE,
  KEY `topic_name` (`topic_name`(191)),
  KEY `topic_en` (`topic_en`(191)),
  KEY `topic_up` (`topic_up`),
  KEY `topic_down` (`topic_down`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='专题表';

-- ----------------------------
-- Table structure for mac_type
-- ----------------------------
DROP TABLE IF EXISTS `mac_type`;
CREATE TABLE `mac_type` (
  `type_id` smallint(6) unsigned NOT NULL AUTO_INCREMENT COMMENT '分类ID',
  `type_name` varchar(60) NOT NULL DEFAULT ''  COMMENT '分类名称',
  `type_en` varchar(60) NOT NULL DEFAULT ''  COMMENT '英文名称',
  `type_sort` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '排序',
  `type_mid` smallint(6) unsigned NOT NULL DEFAULT '1'  COMMENT '模型ID:1视频2文章3电视剧4动漫5体育',
  `type_pid` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '父分类ID',
  `type_status` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '状态:1启用0禁用',
  `type_tpl` varchar(30) NOT NULL DEFAULT ''  COMMENT '分类页模板',
  `type_tpl_list` varchar(30) NOT NULL DEFAULT '' COMMENT '列表页模板',
  `type_tpl_detail` varchar(30) NOT NULL DEFAULT ''  COMMENT '详情页模板',
  `type_tpl_play` varchar(30) NOT NULL DEFAULT ''  COMMENT '播放页模板',
  `type_tpl_down` varchar(30) NOT NULL DEFAULT ''  COMMENT '下载页模板',
  `type_key` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO关键词',
  `type_des` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO描述',
  `type_title` varchar(255) NOT NULL DEFAULT ''  COMMENT 'SEO标题',
  `type_union` varchar(255) NOT NULL DEFAULT '' COMMENT '合并分类ID串',
  `type_extend` mediumtext NOT NULL COMMENT '扩展配置(JSON)',
  `type_logo`  VARCHAR( 255 )  NOT NULL DEFAULT  '' COMMENT '分类Logo',
  `type_pic`  VARCHAR( 1024 )  NOT NULL DEFAULT  '' COMMENT '分类图片',
  `type_jumpurl`  VARCHAR( 150 )  NOT NULL DEFAULT  '' COMMENT '跳转链接',
  PRIMARY KEY (`type_id`),
  KEY `type_sort` (`type_sort`) USING BTREE,
  KEY `type_pid` (`type_pid`) USING BTREE,
  KEY `type_name` (`type_name`),
  KEY `type_en` (`type_en`),
  KEY `type_mid` (`type_mid`)
) ENGINE=MyISAM AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='分类表';


-- ----------------------------
-- Table structure for mac_ulog
-- ----------------------------
DROP TABLE IF EXISTS `mac_ulog`;
CREATE TABLE `mac_ulog` (
  `ulog_id` int(10) unsigned NOT NULL AUTO_INCREMENT  COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '用户ID',
  `ulog_mid` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '模型ID:1视频2文章8漫画',
  `ulog_type` tinyint(1) unsigned NOT NULL DEFAULT '1'  COMMENT '行为类型',
  `ulog_rid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '内容ID',
  `ulog_sid` tinyint(3) unsigned NOT NULL DEFAULT '0'  COMMENT '会话ID',
  `ulog_nid` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '节点ID(播放节点)',
  `ulog_points` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '获得积分',
  `ulog_point` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已观看秒数' ,
  `ulog_duration` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '影片总时长(秒)' ,
  `ulog_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '时间戳',
  `ulog_touch` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '最近到访微秒序号' ,
  PRIMARY KEY (`ulog_id`),
  KEY `ulog_mid` (`ulog_mid`),
  KEY `ulog_type` (`ulog_type`),
  KEY `ulog_rid` (`ulog_rid`),
  KEY `idx_user_mid_type_time` (`user_id`,`ulog_mid`,`ulog_type`,`ulog_time`),
  KEY `idx_read_chapter` (`user_id`,`ulog_mid`,`ulog_type`,`ulog_rid`,`ulog_sid`,`ulog_nid`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户行为日志表';

-- ----------------------------
-- Table structure for mac_user_access_log
-- 用户访问风控日志：登录/失败/注册/关键行为的 IP/UA 明细，用于风控关联封禁。
-- 独立于 mac_ulog（业务凭证表），只追加、不参与去重判定；InnoDB + utf8mb4。
-- ----------------------------
DROP TABLE IF EXISTS `mac_user_access_log`;
CREATE TABLE `mac_user_access_log` (
  `log_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID，0=未登录',
  `user_name` varchar(60) NOT NULL DEFAULT '' COMMENT '登录/失败尝试的账号名',
  `log_action` varchar(20) NOT NULL DEFAULT '' COMMENT '事件:login/login_fail/register/play/down/fav/want/buy/api_token/comment',
  `log_mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '模块ID',
  `log_rid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `log_ip` varchar(45) NOT NULL DEFAULT '' COMMENT '来源IP(匿名化后为/24网段)',
  `log_ip_long` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'IPv4的ip2long,匿名化后置0',
  `log_ua` varchar(255) NOT NULL DEFAULT '' COMMENT '原始UA(截断),匿名化后清空',
  `log_ua_hash` char(32) NOT NULL DEFAULT '' COMMENT 'UA指纹md5,用于关联比对',
  `log_device` varchar(20) NOT NULL DEFAULT '' COMMENT '解析设备类型',
  `log_os` varchar(30) NOT NULL DEFAULT '' COMMENT '解析操作系统',
  `log_browser` varchar(30) NOT NULL DEFAULT '' COMMENT '解析浏览器',
  `log_path` varchar(255) NOT NULL DEFAULT '' COMMENT '请求路径',
  `log_anonymized` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否已匿名化',
  `log_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '记录时间',
  PRIMARY KEY (`log_id`),
  KEY `idx_user_time` (`user_id`,`log_time`),
  KEY `idx_ip_time` (`log_ip`,`log_time`),
  KEY `idx_uahash_time` (`log_ua_hash`,`log_time`),
  KEY `idx_action_time` (`log_action`,`log_time`),
  KEY `idx_time` (`log_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户访问风控日志(IP/UA)';

-- ----------------------------
-- Table structure for mac_vod_play_fail
-- ----------------------------
DROP TABLE IF EXISTS `mac_vod_play_fail`;
CREATE TABLE `mac_vod_play_fail` (
  `fail_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `vod_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '影片ID',
  `vod_sid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '线路序号(第几个播放源)',
  `vod_nid` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '集数序号(0=整条线路)',
  `play_from` varchar(30) NOT NULL DEFAULT '' COMMENT '播放器标识(dplayer/videojs等)',
  `vod_name` varchar(255) NOT NULL DEFAULT '' COMMENT '影片名称(冗余,便于后台列表显示)',
  `fail_count` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '累计失败次数',
  `switch_count` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '成功切换到下一线路次数',
  `first_fail_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '首次失败时间',
  `last_fail_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最近失败时间',
  `last_fail_ip` varchar(45) NOT NULL DEFAULT '' COMMENT '最近失败IP',
  PRIMARY KEY (`fail_id`),
  UNIQUE KEY `uk_vod_sid_nid` (`vod_id`,`vod_sid`,`vod_nid`),
  KEY `fail_count` (`fail_count`),
  KEY `last_fail_time` (`last_fail_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='视频线路播放失败统计';

-- ----------------------------
-- Table structure for mac_vod_audit_rule
-- ----------------------------
DROP TABLE IF EXISTS `mac_vod_audit_rule`;
CREATE TABLE `mac_vod_audit_rule` (
  `rule_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '规则ID',
  `rule_name` varchar(100) NOT NULL DEFAULT '' COMMENT '规则名称',
  `rule_type` varchar(20) NOT NULL DEFAULT 'title_keyword' COMMENT 'title_keyword|pic_empty|pic_invalid',
  `rule_pattern` varchar(500) NOT NULL DEFAULT '' COMMENT '关键词(每行或|分隔)',
  `rule_action` tinyint(1) unsigned NOT NULL DEFAULT '2' COMMENT '0待审 1通过 2驳回',
  `rule_remark` varchar(255) NOT NULL DEFAULT '' COMMENT '命中时写入的审核备注',
  `rule_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '0禁用 1启用',
  `rule_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `rule_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `rule_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`rule_id`),
  KEY `rule_status` (`rule_status`),
  KEY `rule_sort` (`rule_sort`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='视频审核自动规则';

-- ----------------------------
-- Table structure for mac_user
-- ----------------------------
DROP TABLE IF EXISTS `mac_user`;
CREATE TABLE `mac_user` (
  `user_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `group_id` varchar(255) NOT NULL DEFAULT '0' COMMENT '会员组ID,多个用逗号分隔',
  `user_name` varchar(30) NOT NULL DEFAULT ''  COMMENT '登录账号',
  `user_pwd` varchar(255) NOT NULL DEFAULT ''  COMMENT '密码哈希',
  `user_nick_name` varchar(30) NOT NULL DEFAULT ''  COMMENT '昵称',
  `user_qq` varchar(16) NOT NULL DEFAULT ''  COMMENT 'QQ号',
  `user_email` varchar(30) NOT NULL DEFAULT ''  COMMENT '邮箱',
  `user_phone` varchar(16) NOT NULL DEFAULT ''  COMMENT '手机号',
  `user_status` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '状态:1正常0冻结',
  `user_portrait` varchar(100) NOT NULL DEFAULT ''  COMMENT '头像原图',
  `user_portrait_thumb` varchar(100) NOT NULL DEFAULT ''  COMMENT '头像缩略图',
  `user_openid_qq` varchar(40) NOT NULL DEFAULT ''  COMMENT 'QQ OpenID',
  `user_openid_weixin` varchar(40) NOT NULL DEFAULT ''  COMMENT '微信 OpenID',
  `user_question` varchar(255) NOT NULL DEFAULT ''  COMMENT '找回密码问题',
  `user_answer` varchar(255) NOT NULL DEFAULT ''  COMMENT '找回密码答案',
  `user_points` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '可用积分',
  `user_points_froze` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '冻结积分',
  `user_down_quota` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '下载额度',
  `user_reg_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '注册时间戳',
  `user_reg_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '注册IP',
  `user_login_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '本次登录时间戳',
  `user_login_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '本次登录IP',
  `user_last_login_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '上次登录时间戳',
  `user_last_login_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '上次登录IP',
  `user_login_num` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '登录次数',
  `user_extend` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '扩展字段(JSON)',
  `user_random` varchar(32) NOT NULL DEFAULT ''  COMMENT '密码盐值',
  `user_end_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '会员到期时间戳',
  `user_pid` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐人ID',
  `user_pid_2` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '二级推荐人ID',
  `user_pid_3` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '三级推荐人ID',
  `user_invite_code` varchar(20) NOT NULL DEFAULT '' COMMENT '邀请码',
  `user_invite_count` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '邀请人数',
  `user_invite_reward_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后一次发放奖励时间',
  `user_invite_reward_level` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已发放奖励档次(避免重复发放)',
  PRIMARY KEY (`user_id`),
  KEY `user_invite_code` (`user_invite_code`),
  KEY `type_id` (`group_id`) USING BTREE,
  KEY `user_name` (`user_name`),
  KEY `user_reg_time` (`user_reg_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户表';

-- ----------------------------
-- Table structure for mac_visit
-- ----------------------------
DROP TABLE IF EXISTS `mac_visit`;
CREATE TABLE `mac_visit` (
  `visit_id` int(10) unsigned NOT NULL AUTO_INCREMENT  COMMENT '访问ID',
  `user_id` int(10) unsigned DEFAULT '0' COMMENT '用户ID(0为游客)',
  `visit_ip` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '访问IP',
  `visit_ly` varchar(100) NOT NULL DEFAULT '' COMMENT '来源页面',
  `visit_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '访问时间戳',
  PRIMARY KEY (`visit_id`),
  KEY `user_id` (`user_id`),
  KEY `visit_time` (`visit_time`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='访问日志表';

-- ----------------------------
-- Table structure for mac_vod
-- ----------------------------
DROP TABLE IF EXISTS `mac_vod`;
CREATE TABLE `mac_vod` (
  `vod_id` int(10) unsigned NOT NULL AUTO_INCREMENT  COMMENT '视频ID',
  `type_id` smallint(6) NOT NULL DEFAULT '0'  COMMENT '分类ID',
  `type_id_1` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '一级分类ID',
  `group_id` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '用户组权限ID',
  `vod_name` varchar(255) NOT NULL DEFAULT ''  COMMENT '视频标题',
  `vod_sub` varchar(255) NOT NULL DEFAULT ''  COMMENT '副标题',
  `vod_en` varchar(255) NOT NULL DEFAULT ''  COMMENT '英文标题',
  `vod_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '0待审 1已审 2驳回 3草稿 4定时',
  `vod_audit_remark` varchar(255) NOT NULL DEFAULT '' COMMENT '审核备注(驳回理由)',
  `vod_letter` char(1) NOT NULL DEFAULT ''  COMMENT '首字母',
  `vod_color` varchar(6) NOT NULL DEFAULT ''  COMMENT '标题颜色',
  `vod_tag` varchar(100) NOT NULL DEFAULT ''  COMMENT '标签',
  `vod_class` varchar(255) NOT NULL DEFAULT ''  COMMENT '分类别名',
  `vod_pic` varchar(1024) NOT NULL DEFAULT ''  COMMENT '封面图',
  `vod_pic_thumb` varchar(1024) NOT NULL DEFAULT ''  COMMENT '缩略图',
  `vod_pic_slide` varchar(1024) NOT NULL DEFAULT ''  COMMENT '轮播图',
  `vod_pic_original` varchar(1024) NOT NULL DEFAULT ''  COMMENT '原图',
  `vod_pic_screenshot` mediumtext COMMENT '截图',
  `vod_actor` varchar(255) NOT NULL DEFAULT ''  COMMENT '主演',
  `vod_director` varchar(255) NOT NULL DEFAULT ''  COMMENT '导演',
  `vod_writer` varchar(100) NOT NULL DEFAULT ''  COMMENT '编剧',
  `vod_behind` varchar(100) NOT NULL DEFAULT ''  COMMENT '幕后信息',
  `vod_blurb` varchar(255) NOT NULL DEFAULT ''  COMMENT '简介',
  `vod_remarks` varchar(100) NOT NULL DEFAULT ''  COMMENT '备注/更新提示',
  `vod_pubdate` varchar(100) NOT NULL DEFAULT ''  COMMENT '上映日期',
  `vod_publish_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '定时上架时间戳',
  `vod_total` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总集数',
  `vod_serial` varchar(20) NOT NULL DEFAULT '0'  COMMENT '连载状态',
  `vod_tv` varchar(30) NOT NULL DEFAULT ''  COMMENT '剧集列表',
  `vod_weekday` varchar(30) NOT NULL DEFAULT ''  COMMENT '更新周期',
  `vod_area` varchar(20) NOT NULL DEFAULT ''  COMMENT '地区',
  `vod_lang` varchar(10) NOT NULL DEFAULT ''  COMMENT '语言',
  `vod_year` varchar(10) NOT NULL DEFAULT ''  COMMENT '年份',
  `vod_version` varchar(30) NOT NULL DEFAULT ''  COMMENT '版本(高清/蓝光等)',
  `vod_state` varchar(30) NOT NULL DEFAULT ''  COMMENT '状态(完结/连载中)',
  `vod_author` varchar(60) NOT NULL DEFAULT ''  COMMENT '作者',
  `vod_jumpurl` varchar(150) NOT NULL DEFAULT ''  COMMENT '跳转链接',
  `vod_tpl` varchar(30) NOT NULL DEFAULT ''  COMMENT '自定义模板',
  `vod_tpl_play` varchar(30) NOT NULL DEFAULT ''  COMMENT '播放模板',
  `vod_tpl_down` varchar(30) NOT NULL DEFAULT ''  COMMENT '下载模板',
  `vod_isend` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '是否完结:1完结0连载',
  `vod_lock` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '播放权限:0免登录>0需用户组',
  `vod_level` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '推荐等级',
  `vod_copyright` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '版权:1有0无',
  `vod_points` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '观看所需积分',
  `vod_points_play` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '播放所需积分',
  `vod_points_down` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '下载所需积分',
  `vod_hits` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总播放量',
  `vod_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '日播放量',
  `vod_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '周播放量',
  `vod_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '月播放量',
  `vod_duration` varchar(10) NOT NULL DEFAULT ''  COMMENT '时长(分钟)',
  `vod_up` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '顶数',
  `vod_down` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '踩数',
  `vod_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0'  COMMENT '评分',
  `vod_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '总评分',
  `vod_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0'  COMMENT '评分人数',
  `vod_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '更新时间戳',
  `vod_time_add` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '添加时间戳',
  `vod_time_hits` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '最后播放时间戳',
  `vod_time_make` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '生成时间戳',
  `vod_recycle_time` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '回收站时间戳',
  `vod_trysee` smallint(6) unsigned NOT NULL DEFAULT '0'  COMMENT '试看时长(分钟)',
  `vod_douban_id` int(10) unsigned NOT NULL DEFAULT '0'  COMMENT '豆瓣ID',
  `vod_douban_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0'  COMMENT '豆瓣评分',
  `vod_reurl` varchar(255) NOT NULL DEFAULT ''  COMMENT '推荐链接',
  `vod_rel_vod` varchar(255) NOT NULL DEFAULT ''  COMMENT '相关视频ID串',
  `vod_rel_art` varchar(255) NOT NULL DEFAULT ''  COMMENT '相关文章ID串',
  `vod_pwd` varchar(10) NOT NULL DEFAULT ''  COMMENT '访问密码',
  `vod_pwd_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '密码跳转链接',
  `vod_pwd_play` varchar(10) NOT NULL DEFAULT ''  COMMENT '播放密码',
  `vod_pwd_play_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '播放密码跳转链接',
  `vod_pwd_down` varchar(10) NOT NULL DEFAULT ''  COMMENT '下载密码',
  `vod_pwd_down_url` varchar(255) NOT NULL DEFAULT ''  COMMENT '下载密码跳转链接',
  `vod_content` longtext NOT NULL  COMMENT '剧情简介正文',
  `vod_play_from` varchar(255) NOT NULL DEFAULT ''  COMMENT '播放资源组标识',
  `vod_play_server` varchar(255) NOT NULL DEFAULT ''  COMMENT '播放服务器标识',
  `vod_play_note` varchar(255) NOT NULL DEFAULT ''  COMMENT '播放备注',
  `vod_play_url` longtext NOT NULL  COMMENT '播放地址串',
  `vod_down_from` varchar(255) NOT NULL DEFAULT ''  COMMENT '下载资源组标识',
  `vod_down_server` varchar(255) NOT NULL DEFAULT ''  COMMENT '下载服务器标识',
  `vod_down_note` varchar(255) NOT NULL DEFAULT ''  COMMENT '下载备注',
  `vod_down_url` longtext NOT NULL  COMMENT '下载地址串',
  `vod_plot` tinyint(1) unsigned NOT NULL DEFAULT '0'  COMMENT '剧情概况ID',
  `vod_plot_name` longtext NOT NULL  COMMENT '剧情概况标题',
  `vod_plot_detail` longtext NOT NULL  COMMENT '剧情概况详情',
  `vod_share_count` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '分享次数',
  PRIMARY KEY (`vod_id`),
  KEY `type_id` (`type_id`) USING BTREE,
  KEY `type_id_1` (`type_id_1`) USING BTREE,
  KEY `vod_level` (`vod_level`) USING BTREE,
  KEY `vod_hits` (`vod_hits`) USING BTREE,
  KEY `vod_letter` (`vod_letter`) USING BTREE,
  KEY `vod_name` (`vod_name`(191)) USING BTREE,
  KEY `vod_year` (`vod_year`) USING BTREE,
  KEY `vod_area` (`vod_area`) USING BTREE,
  KEY `vod_lang` (`vod_lang`) USING BTREE,
  KEY `vod_tag` (`vod_tag`) USING BTREE,
  KEY `vod_class` (`vod_class`(191)) USING BTREE,
  KEY `vod_lock` (`vod_lock`) USING BTREE,
  KEY `vod_up` (`vod_up`) USING BTREE,
  KEY `vod_down` (`vod_down`) USING BTREE,
  KEY `vod_en` (`vod_en`(191)) USING BTREE,
  KEY `vod_hits_day` (`vod_hits_day`) USING BTREE,
  KEY `vod_hits_week` (`vod_hits_week`) USING BTREE,
  KEY `vod_hits_month` (`vod_hits_month`) USING BTREE,
  KEY `vod_plot` (`vod_plot`) USING BTREE,
  KEY `vod_points_play` (`vod_points_play`) USING BTREE,
  KEY `vod_points_down` (`vod_points_down`) USING BTREE,
  KEY `group_id` (`group_id`) USING BTREE,
  KEY `vod_time_add` (`vod_time_add`) USING BTREE,
  KEY `vod_time` (`vod_time`) USING BTREE,
  KEY `vod_publish_time` (`vod_publish_time`) USING BTREE,
  KEY `vod_time_make` (`vod_time_make`) USING BTREE,
  KEY `vod_actor` (`vod_actor`(191)) USING BTREE,
  KEY `vod_director` (`vod_director`(191)) USING BTREE,
  KEY `vod_score_all` (`vod_score_all`) USING BTREE,
  KEY `vod_score_num` (`vod_score_num`) USING BTREE,
  KEY `vod_total` (`vod_total`) USING BTREE,
  KEY `vod_score` (`vod_score`) USING BTREE,
  KEY `vod_version` (`vod_version`),
  KEY `vod_state` (`vod_state`),
  KEY `vod_isend` (`vod_isend`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='视频表';

-- ----------------------------
-- Table structure for mac_website
-- ----------------------------
DROP TABLE IF EXISTS `mac_website`;
CREATE TABLE `mac_website` (
  `website_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '网站ID',
  `type_id` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '分类ID',
  `type_id_1` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '一级分类ID',
  `website_name` varchar(60) NOT NULL DEFAULT '' COMMENT '网站名称',
  `website_sub` varchar(255) NOT NULL DEFAULT '' COMMENT '副标题',
  `website_en` varchar(255) NOT NULL DEFAULT '' COMMENT '英文名称',
  `website_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态:1启用0禁用',
  `website_letter` char(1) NOT NULL DEFAULT '' COMMENT '首字母',
  `website_color` varchar(6) NOT NULL DEFAULT '' COMMENT '标题颜色',
  `website_lock` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '锁定:1锁定0未锁',
  `website_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `website_jumpurl` varchar(255) NOT NULL DEFAULT '' COMMENT '跳转链接',
  `website_pic` varchar(1024) NOT NULL DEFAULT '' COMMENT '网站截图',
  `website_pic_screenshot` mediumtext COMMENT '屏幕截图',
  `website_logo` varchar(255) NOT NULL DEFAULT '' COMMENT '网站Logo',
  `website_area` varchar(20) NOT NULL DEFAULT '' COMMENT '地区',
  `website_lang` varchar(10) NOT NULL DEFAULT '' COMMENT '语言',
  `website_level` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '推荐等级',
  `website_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  `website_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间戳',
  `website_time_hits` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后点击时间戳',
  `website_time_make` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '生成时间戳',
  `website_time_referer` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最后来路时间戳',
  `website_hits` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总点击量',
  `website_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '日点击量',
  `website_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '周点击量',
  `website_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '月点击量',
  `website_score` decimal(3,1) unsigned NOT NULL DEFAULT '0.0' COMMENT '评分',
  `website_score_all` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总评分',
  `website_score_num` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '评分人数',
  `website_up` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '顶数',
  `website_down` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '踩数',
  `website_referer` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '从来路域名',
  `website_referer_day` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '日来路数',
  `website_referer_week` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '周来路数',
  `website_referer_month` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '月来路数',
  `website_tag` varchar(100) NOT NULL DEFAULT '' COMMENT '标签',
  `website_class` varchar(255) NOT NULL DEFAULT '' COMMENT '分类别名',
  `website_remarks` varchar(100) NOT NULL DEFAULT '' COMMENT '备注',
  `website_tpl` varchar(30) NOT NULL DEFAULT '' COMMENT '自定义模板',
  `website_blurb` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `website_content` longtext NOT NULL COMMENT '详细介绍',
  PRIMARY KEY (`website_id`),
  KEY `type_id` (`type_id`),
  KEY `type_id_1` (`type_id_1`),
  KEY `website_name` (`website_name`),
  KEY `website_en` (`website_en`(191)),
  KEY `website_letter` (`website_letter`),
  KEY `website_sort` (`website_sort`),
  KEY `website_lock` (`website_lock`),
  KEY `website_time` (`website_time`),
  KEY `website_time_add` (`website_time_add`),
  KEY `website_time_referer` (`website_time_referer`),
  KEY `website_hits` (`website_hits`),
  KEY `website_hits_day` (`website_hits_day`),
  KEY `website_hits_week` (`website_hits_week`),
  KEY `website_hits_month` (`website_hits_month`),
  KEY `website_time_make` (`website_time_make`),
  KEY `website_score` (`website_score`),
  KEY `website_score_all` (`website_score_all`),
  KEY `website_score_num` (`website_score_num`),
  KEY `website_up` (`website_up`),
  KEY `website_down` (`website_down`),
  KEY `website_level` (`website_level`),
  KEY `website_tag` (`website_tag`),
  KEY `website_class` (`website_class`(191)),
  KEY `website_referer` (`website_referer`),
  KEY `website_referer_day` (`website_referer_day`),
  KEY `website_referer_week` (`website_referer_week`),
  KEY `website_referer_month` (`website_referer_month`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='网站链接/网址表';


-- ----------------------------
-- Table structure for mac_vod_search
-- ----------------------------
DROP TABLE IF EXISTS `mac_vod_search`;
CREATE TABLE `mac_vod_search` (
  `search_key` char(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL COMMENT '搜索键（关键词md5）',
  `search_word` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL COMMENT '搜索关键词',
  `search_field` varchar(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL COMMENT '搜索字段名（可有多个，用|分隔）',
  `search_hit_count` bigint unsigned NOT NULL DEFAULT '0' COMMENT '搜索命中次数',
  `search_last_hit_time` int unsigned NOT NULL DEFAULT '0' COMMENT '最近命中时间',
  `search_update_time` int unsigned NOT NULL DEFAULT '0' COMMENT '添加时间',
  `search_result_count` int unsigned NOT NULL DEFAULT '0' COMMENT '结果Id数量',
  `search_result_ids` mediumtext CHARACTER SET ascii COLLATE ascii_bin NOT NULL COMMENT '搜索结果Id列表，英文半角逗号分隔',
  PRIMARY KEY (`search_key`),
  KEY `search_field` (`search_field`),
  KEY `search_update_time` (`search_update_time`),
  KEY `search_hit_count` (`search_hit_count`),
  KEY `search_last_hit_time` (`search_last_hit_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='vod搜索缓存表';


-- ----------------------------
-- Table structure for mac_search_query_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_search_query_log`;
CREATE TABLE `mac_search_query_log` (
  `log_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `mid` tinyint(3) unsigned NOT NULL DEFAULT '1' COMMENT '模型ID',
  `keyword` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '搜索关键词',
  `log_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '搜索时间戳',
  PRIMARY KEY (`log_id`),
  KEY `idx_user_time` (`user_id`,`log_time`),
  KEY `idx_time` (`log_time`),
  KEY `idx_keyword` (`keyword`(32))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='前台搜索关键词日志（热门词/用户历史）';


-- ----------------------------
-- Table structure for mac_seo_ai_result
-- ----------------------------
DROP TABLE IF EXISTS `mac_seo_ai_result`;
CREATE TABLE `mac_seo_ai_result` (
  `seo_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `seo_mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '模型ID',
  `seo_obj_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `seo_obj_uuid` char(36) NOT NULL DEFAULT '' COMMENT '内容UUID',
  `seo_title` varchar(255) NOT NULL DEFAULT '' COMMENT 'AI生成SEO标题',
  `seo_keywords` varchar(500) NOT NULL DEFAULT '' COMMENT 'AI生成关键词',
  `seo_description` varchar(500) NOT NULL DEFAULT '' COMMENT 'AI生成描述',
  `seo_provider` varchar(32) NOT NULL DEFAULT '' COMMENT 'AI服务商',
  `seo_model` varchar(64) NOT NULL DEFAULT '' COMMENT 'AI模型名',
  `seo_source_hash` char(40) NOT NULL DEFAULT '' COMMENT '源内容哈希',
  `seo_error` varchar(255) NOT NULL DEFAULT '' COMMENT '错误信息',
  `seo_status` tinyint(3) unsigned NOT NULL DEFAULT '1' COMMENT '状态:0待生成1成功2失败',
  `seo_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `seo_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`seo_id`),
  UNIQUE KEY `seo_obj` (`seo_mid`,`seo_obj_id`),
  UNIQUE KEY `seo_obj_uuid` (`seo_mid`,`seo_obj_uuid`),
  KEY `seo_time_update` (`seo_time_update`)
) ENGINE=MyISAM AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='AI SEO 生成结果表';

-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_day_overview
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_day_overview`;
CREATE TABLE `mac_analytics_day_overview` (
  `stat_date` date NOT NULL COMMENT '统计日（站点时区日历日）',
  `pv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '页面浏览量',
  `uv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '独立访客（按 visitor_id/cookie 去重，由任务写入）',
  `session_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话数',
  `new_reg` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '新注册用户数',
  `user_login_dau` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '登录日活（当日有登录行为的用户数）',
  `user_active_mau` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '月活（自然月内去重活跃，可月末回填或滚动窗口）',
  `order_paid_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '已支付订单笔数',
  `order_paid_amount` decimal(14,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '已支付订单金额',
  `recharge_amount` decimal(14,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '充值类金额（可与订单拆分或等于 order 中充值类型汇总）',
  `ad_impression` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '广告曝光',
  `ad_click` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '广告点击',
  `avg_session_duration_sec` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '平均会话时长（秒）',
  `bounce_rate` decimal(6,2) NOT NULL DEFAULT '0.00' COMMENT '跳出率 0-100（单页会话/总会话）',
  `retention_d1` decimal(6,2) NOT NULL DEFAULT '0.00' COMMENT '次日留存率 0-100（按 cohort 任务写入）',
  `retention_d7` decimal(6,2) NOT NULL DEFAULT '0.00' COMMENT '7日留存率',
  `retention_d30` decimal(6,2) NOT NULL DEFAULT '0.00' COMMENT '30日留存率',
  `pv_web` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT 'Web 端 PV',
  `pv_h5` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT 'H5 端 PV',
  `pv_android` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT 'Android PV',
  `pv_ios` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT 'iOS PV',
  `pv_other` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '未知/其它端 PV',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '本条汇总更新时间 UNIX',
  PRIMARY KEY (`stat_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-全站按日汇总';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_day_dim
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_day_dim`;
CREATE TABLE `mac_analytics_day_dim` (
  `analytics_day_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `stat_date` date NOT NULL COMMENT '统计日期',
  `dim_type` varchar(32) NOT NULL COMMENT '维度类型',
  `dim_key` varchar(128) NOT NULL COMMENT '维度取值',
  `pv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '页面浏览量',
  `uv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '独立访客数',
  `session_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话数',
  `new_reg` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '新注册数',
  `dau` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '该切片下日活（定义与任务一致即可）',
  `order_paid_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '支付订单数',
  `order_paid_amount` decimal(14,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '支付金额',
  `ad_click` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '广告点击数',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`analytics_day_id`),
  UNIQUE KEY `uk_date_dim` (`stat_date`,`dim_type`,`dim_key`),
  KEY `idx_dim_type_date` (`dim_type`,`stat_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-按日多维切片';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_hour_dim
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_hour_dim`;
CREATE TABLE `mac_analytics_hour_dim` (
  `analytics_hour_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `stat_hour` datetime NOT NULL COMMENT '整点时间，如 2026-04-15 08:00:00',
  `dim_type` varchar(32) NOT NULL DEFAULT 'all' COMMENT '同 day_dim，all 表示全站',
  `dim_key` varchar(128) NOT NULL DEFAULT '' COMMENT '维度取值',
  `pv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '页面浏览量',
  `uv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '独立访客数',
  `session_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话数',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`analytics_hour_id`),
  UNIQUE KEY `uk_hour_dim` (`stat_hour`,`dim_type`,`dim_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-按小时多维';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_session
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_session`;
CREATE TABLE `mac_analytics_session` (
  `session_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '会话ID',
  `session_key` varchar(64) NOT NULL COMMENT '服务端生成或客户端上报的会话ID',
  `visitor_id` varchar(64) NOT NULL DEFAULT '' COMMENT '匿名访客标识（cookie/device）',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `device_type` varchar(16) NOT NULL DEFAULT '' COMMENT 'web/h5/android/ios',
  `os` varchar(32) NOT NULL DEFAULT '' COMMENT '操作系统',
  `browser` varchar(32) NOT NULL DEFAULT '' COMMENT '浏览器',
  `app_version` varchar(32) NOT NULL DEFAULT '' COMMENT '应用版本',
  `region_code` varchar(16) NOT NULL DEFAULT '' COMMENT '省/国家等简码',
  `channel` varchar(64) NOT NULL DEFAULT '' COMMENT '渠道：utm、应用市场等',
  `entry_path` varchar(512) NOT NULL DEFAULT '' COMMENT '落地路径',
  `exit_path` varchar(512) NOT NULL DEFAULT '' COMMENT '离开前最后路径',
  `page_count` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '浏览页面数',
  `duration_sec` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话时长',
  `is_bounce` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否跳出会话(仅1次浏览即离开)',
  `started_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话开始时间戳',
  `ended_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '会话结束时间戳',
  PRIMARY KEY (`session_id`),
  UNIQUE KEY `uk_session_key` (`session_key`),
  KEY `idx_started` (`started_at`),
  KEY `idx_user` (`user_id`),
  KEY `idx_visitor` (`visitor_id`),
  KEY `idx_device_date` (`device_type`,`started_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-会话';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_pageview
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_pageview`;
CREATE TABLE `mac_analytics_pageview` (
  `analytics_pageview_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `session_id` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '会话ID',
  `visitor_id` varchar(64) NOT NULL DEFAULT '' COMMENT '访客ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `path` varchar(512) NOT NULL DEFAULT '' COMMENT '路径或路由',
  `mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '模块 1视频2文章8漫画等，0非内容页',
  `rid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '分类ID，便于关联多维',
  `stay_ms` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '停留毫秒（离开页或心跳上报）',
  `prev_path` varchar(512) NOT NULL DEFAULT '' COMMENT '上一页路径，构路径漏斗',
  `referer_host` varchar(255) NOT NULL DEFAULT '' COMMENT '来路域名',
  `ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '时间戳',
  `stat_date` date NOT NULL COMMENT '统计日期',
  PRIMARY KEY (`analytics_pageview_id`),
  KEY `idx_session_ts` (`session_id`,`ts`),
  KEY `idx_ts` (`ts`),
  KEY `idx_stat_date` (`stat_date`),
  KEY `idx_content` (`mid`,`rid`,`ts`),
  KEY `idx_type_ts` (`type_id`,`ts`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-页面浏览明细';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_event
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_event`;
CREATE TABLE `mac_analytics_event` (
  `analytics_event_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '事件ID',
  `event_code` varchar(48) NOT NULL COMMENT '事件编码 ad_click / pay_intent / ...',
  `session_id` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '会话ID',
  `visitor_id` varchar(64) NOT NULL DEFAULT '' COMMENT '访客ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `device_type` varchar(16) NOT NULL DEFAULT '' COMMENT '设备类型',
  `region_code` varchar(16) NOT NULL DEFAULT '' COMMENT '地区编码',
  `mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '模型ID',
  `rid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `props` varchar(2048) NOT NULL DEFAULT '' COMMENT 'JSON 扩展字段,5.7+ 环境可改为 JSON 类型更优',
  `ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '事件时间戳',
  `stat_date` date NOT NULL COMMENT '统计日期',
  PRIMARY KEY (`analytics_event_id`),
  KEY `idx_event_ts` (`event_code`,`ts`),
  KEY `idx_ts` (`ts`),
  KEY `idx_stat_date` (`stat_date`),
  KEY `idx_session_id` (`session_id`),
  KEY `idx_user_ts` (`user_id`,`ts`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-通用事件';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_content_day
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_content_day`;
CREATE TABLE `mac_analytics_content_day` (
  `stat_date` date NOT NULL COMMENT '统计日期',
  `mid` tinyint(3) unsigned NOT NULL COMMENT '1视频2文章8漫画',
  `content_id` int(10) unsigned NOT NULL COMMENT '内容ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '分类，冗余便于按类分析',
  `view_pv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '浏览量',
  `view_uv` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '浏览独立访客',
  `play_or_read_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '播放/阅读次数（按业务定义）',
  `avg_stay_ms` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '平均停留',
  `bounce_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '仅访问该内容即离开的会话数（任务算）',
  `collect_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '收藏新增',
  `want_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '想看新增',
  `order_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关联订单数（付费转化）',
  `order_amount` decimal(14,2) unsigned NOT NULL DEFAULT '0.00' COMMENT '订单金额',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`stat_date`,`mid`,`content_id`),
  KEY `idx_date_type` (`stat_date`,`type_id`),
  KEY `idx_hot` (`stat_date`,`view_pv`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-内容按日效果';


-- -----------------------------------------------------------------------------
-- Table structure for mac_analytics_retention_cohort
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_analytics_retention_cohort`;
CREATE TABLE `mac_analytics_retention_cohort` (
  `cohort_date` date NOT NULL COMMENT 'cohort 基准日（常用：注册日）',
  `cohort_type` varchar(16) NOT NULL DEFAULT 'register' COMMENT '队列类型',
  `return_day` smallint(5) unsigned NOT NULL COMMENT '回访间隔天 0=当日 1=次日',
  `user_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '该日仍活跃用户数',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`cohort_date`,`cohort_type`,`return_day`),
  KEY `idx_cohort` (`cohort_date`,`cohort_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='运营统计-留存 cohort';

-- -----------------------------------------------------------------------------
-- Table structure for mac_content_ai_annotation
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_content_ai_annotation`;
CREATE TABLE `mac_content_ai_annotation` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `mid` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '模块 1=视频 2=文章',
  `content_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容 ID',
  `ai_tags` varchar(500) NOT NULL DEFAULT '' COMMENT 'AI 建议标签，逗号分隔',
  `ai_summary` varchar(1000) NOT NULL DEFAULT '' COMMENT 'AI 建议摘要',
  `ai_type_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT 'AI 建议分类，0=无建议',
  `ai_confidence` decimal(4,3) unsigned NOT NULL DEFAULT '0.000' COMMENT '模型自评置信度 0-1',
  `source_hash` char(40) NOT NULL DEFAULT '' COMMENT '源文本 SHA1，用于变更检测',
  `status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '0=待采纳 1=已采纳 2=已拒绝 3=生成失败',
  `provider` varchar(32) NOT NULL DEFAULT '' COMMENT 'AI服务商',
  `model` varchar(64) NOT NULL DEFAULT '' COMMENT '模型名',
  `error_msg` varchar(255) NOT NULL DEFAULT '' COMMENT '错误信息',
  `time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_obj` (`mid`,`content_id`),
  KEY `idx_status` (`status`),
  KEY `idx_time_update` (`time_update`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='内容 AI 标注结果（待采纳队列）';

-- -----------------------------------------------------------------------------
-- Table structure for mac_content_quality
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_content_quality`;
CREATE TABLE `mac_content_quality` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `mid` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '模块 1=视频 2=文章',
  `content_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容 ID',
  `type_id` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '分类，冗余便于按类分析',
  `score_total` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '综合质量分',
  `score_behavior` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '行为分',
  `score_interact` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '互动分',
  `score_complete` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '完整度分',
  `score_fresh` decimal(5,2) NOT NULL DEFAULT '0.00' COMMENT '新鲜度分',
  `is_cold_start` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否冷启动内容',
  `calc_date` date NOT NULL DEFAULT '1970-01-01' COMMENT '计算日期',
  `time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_obj` (`mid`,`content_id`),
  KEY `idx_score` (`mid`,`score_total`),
  KEY `idx_type` (`type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='内容质量分';

-- -----------------------------------------------------------------------------
-- Table structure for mac_user_profile
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_user_profile`;
CREATE TABLE `mac_user_profile` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `prefer_types` varchar(500) NOT NULL DEFAULT '' COMMENT '偏好分类 JSON [{type_id,w}] Top-N',
  `prefer_tags` varchar(1000) NOT NULL DEFAULT '' COMMENT '偏好标签 JSON Top-N',
  `avg_completion_rate` decimal(5,4) NOT NULL DEFAULT '0.0000' COMMENT '平均完播率 0-1',
  `watch_cnt_window` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '窗口内播放次数',
  `pay_amount_window` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '窗口内消费金额',
  `activity_level` tinyint(1) NOT NULL DEFAULT '0' COMMENT '活跃度 0沉睡 1低 2中 3高',
  `last_active_time` int(10) NOT NULL DEFAULT '0' COMMENT '最后活跃时间戳',
  `calc_date` date NOT NULL DEFAULT '1970-01-01' COMMENT '计算日期',
  `time_add` int(10) NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `time_update` int(10) NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user` (`user_id`),
  KEY `idx_activity` (`activity_level`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户画像';

-- ----------------------------
-- Table structure for mac_task
-- ----------------------------
DROP TABLE IF EXISTS `mac_task`;
CREATE TABLE `mac_task` (
  `task_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '任务ID',
  `task_name` varchar(100) NOT NULL DEFAULT '' COMMENT '任务名称',
  `task_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '任务类型 1=每日任务 2=新手任务',
  `task_action` varchar(50) NOT NULL DEFAULT '' COMMENT '任务动作标识',
  `task_icon` varchar(255) NOT NULL DEFAULT '' COMMENT '任务图标',
  `task_desc` varchar(255) NOT NULL DEFAULT '' COMMENT '任务描述',
  `task_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '奖励积分',
  `task_target` int(10) unsigned NOT NULL DEFAULT '1' COMMENT '目标次数',
  `task_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `task_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=启用',
  `task_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间',
  `task_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  PRIMARY KEY (`task_id`),
  KEY `task_type` (`task_type`),
  UNIQUE KEY `task_action` (`task_action`),
  KEY `task_status` (`task_status`),
  KEY `task_sort` (`task_sort`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='任务定义表';

-- ----------------------------
-- Default data for mac_task
-- ----------------------------
INSERT INTO `mac_task` (`task_name`,`task_type`,`task_action`,`task_desc`,`task_points`,`task_target`,`task_sort`,`task_status`,`task_time_add`,`task_time`) VALUES
('每日签到',1,'daily_sign','每天签到获得积分奖励',5,1,1,1,0,0),
('观看影片',1,'watch_vod','每日观看3部影片',3,3,2,1,0,0),
('分享影片',1,'share_vod','每日分享1次影片到社交平台',2,1,3,1,0,0),
('发表评论',1,'post_comment','每日发表1条评论',2,1,4,1,0,0),
('绑定手机',2,'bind_phone','绑定手机号码',20,1,1,1,0,0),
('绑定邮箱',2,'bind_email','绑定电子邮箱',20,1,2,1,0,0),
('设置头像',2,'set_portrait','上传个人头像',10,1,3,1,0,0),
('完善资料',2,'complete_profile','填写个人昵称等资料',10,1,4,1,0,0),
('首次充值',2,'first_pay','完成首次充值',50,1,5,1,0,0);

-- ----------------------------
-- Table structure for mac_task_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_task_log`;
CREATE TABLE `mac_task_log` (
  `log_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `task_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '任务ID',
  `task_action` varchar(50) NOT NULL DEFAULT '' COMMENT '任务动作标识',
  `log_progress` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '当前进度',
  `log_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '状态 0=进行中 1=已完成待领取 2=已领取',
  `log_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '获得积分',
  `log_date` date NOT NULL COMMENT '任务日期',
  `log_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '记录时间',
  `log_claim_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '领取奖励时间',
  PRIMARY KEY (`log_id`),
  UNIQUE KEY `user_task_date` (`user_id`, `task_id`, `log_date`),
  KEY `task_id` (`task_id`),
  KEY `log_status` (`log_status`),
  KEY `log_date` (`log_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户任务记录表';

-- ----------------------------
-- Table structure for mac_sign_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_sign_log`;
CREATE TABLE `mac_sign_log` (
  `sign_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `sign_date` date NOT NULL COMMENT '签到日期',
  `sign_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '签到时间戳',
  `sign_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '获得积分',
  `sign_serial_days` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '连续签到天数（仅记录，里程碑判定已改用累计签到次数）',
  PRIMARY KEY (`sign_id`),
  UNIQUE KEY `user_date` (`user_id`, `sign_date`),
  KEY `sign_date` (`sign_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='签到记录表';

-- ----------------------------
-- Table structure for mac_sign_milestone
-- ----------------------------
DROP TABLE IF EXISTS `mac_sign_milestone`;
CREATE TABLE `mac_sign_milestone` (
  `milestone_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '里程碑ID',
  `milestone_name` varchar(100) NOT NULL DEFAULT '' COMMENT '里程碑名称',
  `milestone_days` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '所需累计签到次数',
  `milestone_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '奖励积分',
  `milestone_icon` varchar(255) NOT NULL DEFAULT '' COMMENT '里程碑图标',
  `milestone_desc` varchar(255) NOT NULL DEFAULT '' COMMENT '里程碑描述',
  `milestone_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `milestone_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=启用',
  `milestone_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间',
  `milestone_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  PRIMARY KEY (`milestone_id`),
  KEY `milestone_days` (`milestone_days`),
  KEY `milestone_status` (`milestone_status`),
  KEY `milestone_sort` (`milestone_sort`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='签到里程碑定义表';

-- ----------------------------
-- Default data for mac_sign_milestone
-- ----------------------------
INSERT INTO `mac_sign_milestone` (`milestone_name`,`milestone_days`,`milestone_points`,`milestone_desc`,`milestone_sort`,`milestone_status`,`milestone_time_add`,`milestone_time`) VALUES
('累计签到5次', 5, 10, '累计签到5次可领取10个金币', 1, 1, 0, 0),
('累计签到10次', 10, 25, '累计签到10次可领取25个金币', 2, 1, 0, 0),
('累计签到20次', 20, 50, '累计签到20次可领取50个金币', 3, 1, 0, 0),
('累计签到40次', 40, 100, '累计签到40次可领取100个金币', 4, 1, 0, 0),
('累计签到80次', 80, 200, '累计签到80次可领取200个金币', 5, 1, 0, 0),
('累计签到150次', 150, 400, '累计签到150次可领取400个金币', 6, 1, 0, 0);

-- ----------------------------
-- Table structure for mac_sign_milestone_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_sign_milestone_log`;
CREATE TABLE `mac_sign_milestone_log` (
  `log_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `milestone_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '里程碑ID',
  `milestone_days` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '里程碑所需天数',
  `log_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '获得积分',
  `log_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '领取时间',
  PRIMARY KEY (`log_id`),
  UNIQUE KEY `user_milestone` (`user_id`, `milestone_id`),
  KEY `milestone_id` (`milestone_id`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='签到里程碑领取记录表';

-- ----------------------------
-- Table structure for mac_sign_bonus (签到加成规则：连续加成/月度累计/月度满勤)
-- ----------------------------
DROP TABLE IF EXISTS `mac_sign_bonus`;
CREATE TABLE `mac_sign_bonus` (
  `bonus_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '规则ID',
  `bonus_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '类型 1=连续签到加成 2=月度累计奖 3=月度满勤奖',
  `bonus_days` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '门槛：连续天数/当月签到次数；类型3填0',
  `bonus_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '奖励金币',
  `bonus_name` varchar(100) NOT NULL DEFAULT '' COMMENT '规则名称',
  `bonus_desc` varchar(255) NOT NULL DEFAULT '' COMMENT '规则描述',
  `bonus_sort` int(10) NOT NULL DEFAULT '0' COMMENT '排序',
  `bonus_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=启用',
  `bonus_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间',
  `bonus_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  PRIMARY KEY (`bonus_id`),
  KEY `bonus_type` (`bonus_type`),
  KEY `bonus_status` (`bonus_status`),
  KEY `bonus_sort` (`bonus_sort`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='签到加成规则表';

-- ----------------------------
-- Default data for mac_sign_bonus
-- ----------------------------
INSERT INTO `mac_sign_bonus` (`bonus_type`,`bonus_days`,`bonus_points`,`bonus_name`,`bonus_desc`,`bonus_sort`,`bonus_status`,`bonus_time_add`,`bonus_time`) VALUES
(1, 3, 2, '连续签到3天', '连续签到满3天当天额外奖励2金币', 1, 1, 0, 0),
(1, 7, 5, '连续签到7天', '连续签到满7天当天额外奖励5金币', 2, 1, 0, 0),
(1, 15, 10, '连续签到15天', '连续签到满15天当天额外奖励10金币', 3, 1, 0, 0),
(1, 30, 20, '连续签到30天', '连续签到满30天当天额外奖励20金币', 4, 1, 0, 0),
(2, 15, 30, '月度签到15次', '当月累计签到满15次奖励30金币', 1, 1, 0, 0),
(2, 20, 60, '月度签到20次', '当月累计签到满20次奖励60金币', 2, 1, 0, 0),
(3, 0, 150, '月度全勤', '当月每日签到全勤奖励150金币', 1, 1, 0, 0);

-- ----------------------------
-- Table structure for mac_sign_bonus_log (加成发放记录，防重复)
-- ----------------------------
DROP TABLE IF EXISTS `mac_sign_bonus_log`;
CREATE TABLE `mac_sign_bonus_log` (
  `log_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `bonus_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '规则ID',
  `bonus_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '类型快照',
  `bonus_period` varchar(20) NOT NULL DEFAULT '' COMMENT '发放周期 连续=YYYY-MM-DD 月度=YYYY-MM',
  `log_points` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发放金币',
  `log_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发放时间',
  PRIMARY KEY (`log_id`),
  UNIQUE KEY `user_bonus_period` (`user_id`, `bonus_id`, `bonus_period`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='签到加成发放记录表';

-- ----------------------------
-- Table structure for mac_ext_provider
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_provider`;
CREATE TABLE `mac_ext_provider` (
  `provider_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '供应商ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `provider_name` varchar(80) NOT NULL DEFAULT '' COMMENT '供应商名称',
  `provider_enabled` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '是否启用:1是0否',
  `provider_type` varchar(32) NOT NULL DEFAULT 'api' COMMENT '供应商类型',
  `provider_conf` mediumtext NOT NULL COMMENT '配置(JSON)',
  `provider_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `provider_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`provider_id`),
  UNIQUE KEY `provider_code` (`provider_code`),
  KEY `provider_enabled` (`provider_enabled`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-供应商配置表';

-- ----------------------------
-- Table structure for mac_ext_source_item
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_source_item`;
CREATE TABLE `mac_ext_source_item` (
  `item_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '条目ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `item_key` varchar(128) NOT NULL DEFAULT '' COMMENT '源系统唯一键',
  `item_mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '模型ID',
  `item_title` varchar(255) NOT NULL DEFAULT '' COMMENT '标题',
  `item_subtitle` varchar(255) NOT NULL DEFAULT '' COMMENT '副标题',
  `item_snippet` varchar(500) NOT NULL DEFAULT '' COMMENT '摘要',
  `item_url` varchar(500) NOT NULL DEFAULT '' COMMENT '源URL',
  `item_cover` varchar(500) NOT NULL DEFAULT '' COMMENT '封面图',
  `item_score` decimal(8,4) NOT NULL DEFAULT '0.0000' COMMENT '评分',
  `item_release_date` varchar(20) NOT NULL DEFAULT '' COMMENT '上映日期',
  `item_payload` mediumtext NOT NULL COMMENT '完整数据(JSON)',
  `item_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `item_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`item_id`),
  UNIQUE KEY `uk_provider_item` (`provider_code`,`item_key`),
  KEY `idx_mid_score` (`item_mid`,`item_score`),
  KEY `idx_title` (`item_title`),
  KEY `idx_time_update` (`item_time_update`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-标准化条目表';

-- ----------------------------
-- Table structure for mac_ext_source_map
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_source_map`;
CREATE TABLE `mac_ext_source_map` (
  `map_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '映射ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `item_key` varchar(128) NOT NULL DEFAULT '' COMMENT '源系统唯一键',
  `cms_mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT 'CMS模型ID',
  `cms_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'CMS内容ID',
  `map_confidence` decimal(8,4) NOT NULL DEFAULT '0.0000' COMMENT '匹配置信度',
  `map_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `map_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`map_id`),
  UNIQUE KEY `uk_map` (`provider_code`,`item_key`,`cms_mid`,`cms_id`),
  KEY `idx_cms_obj` (`cms_mid`,`cms_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-CMS映射表';

-- ----------------------------
-- Table structure for mac_ext_search_cache
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_search_cache`;
CREATE TABLE `mac_ext_search_cache` (
  `cache_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '缓存ID',
  `cache_key` char(40) NOT NULL DEFAULT '' COMMENT '缓存键',
  `query_word` varchar(255) NOT NULL DEFAULT '' COMMENT '搜索词',
  `query_mid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '搜索模型ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `result_total` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '结果总数',
  `result_payload` mediumtext NOT NULL COMMENT '结果数据(JSON)',
  `expire_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '过期时间戳',
  `cache_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `cache_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`cache_id`),
  UNIQUE KEY `uk_cache_key` (`cache_key`),
  KEY `idx_query` (`query_word`,`query_mid`),
  KEY `idx_expire` (`expire_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-搜索缓存表';

-- ----------------------------
-- Table structure for mac_ext_sync_job
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_sync_job`;
CREATE TABLE `mac_ext_sync_job` (
  `job_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '任务ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `job_type` varchar(32) NOT NULL DEFAULT 'feed_recent' COMMENT '任务类型',
  `job_status` tinyint(3) unsigned NOT NULL DEFAULT '1' COMMENT '任务状态',
  `job_param` varchar(1000) NOT NULL DEFAULT '' COMMENT '任务参数(JSON)',
  `job_last_run` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '上次运行时间戳',
  `job_next_run` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '下次运行时间戳',
  `job_interval` int(10) unsigned NOT NULL DEFAULT '3600' COMMENT '运行间隔(秒)',
  `job_retry` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '重试次数',
  `job_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `job_time_update` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`job_id`),
  KEY `idx_status_next` (`job_status`,`job_next_run`),
  KEY `idx_provider` (`provider_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-同步任务表';

-- ----------------------------
-- Table structure for mac_ext_sync_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_ext_sync_log`;
CREATE TABLE `mac_ext_sync_log` (
  `log_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '日志ID',
  `job_id` bigint(20) unsigned NOT NULL DEFAULT '0' COMMENT '任务ID',
  `provider_code` varchar(32) NOT NULL DEFAULT '' COMMENT '供应商编码',
  `log_status` tinyint(3) unsigned NOT NULL DEFAULT '1' COMMENT '日志状态',
  `log_msg` varchar(1000) NOT NULL DEFAULT '' COMMENT '日志消息',
  `log_total` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '总处理数',
  `log_success` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '成功数',
  `log_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  PRIMARY KEY (`log_id`),
  KEY `idx_provider_time` (`provider_code`,`log_time_add`),
  KEY `idx_job` (`job_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='外部数据源-同步日志表';

-- ----------------------------
-- Table structure for mac_chatroom
-- ----------------------------
DROP TABLE IF EXISTS `mac_chatroom`;
CREATE TABLE `mac_chatroom` (
  `chat_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  `vod_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '影片ID(聊天室房间)',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `user_name` varchar(30) NOT NULL DEFAULT '' COMMENT '用户昵称',
  `chat_content` varchar(500) NOT NULL DEFAULT '' COMMENT '聊天内容',
  `chat_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'IP',
  `chat_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发送时间',
  `chat_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=正常',
  `chat_report` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '举报次数',
  PRIMARY KEY (`chat_id`),
  KEY `user_id` (`user_id`),
  KEY `chat_time` (`chat_time`),
  KEY `chat_status` (`chat_status`),
  KEY `vod_chat` (`vod_id`, `chat_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='聊天室消息表';

-- ----------------------------
-- Table structure for mac_danmaku
-- ----------------------------
DROP TABLE IF EXISTS `mac_danmaku`;
CREATE TABLE `mac_danmaku` (
  `danmaku_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '弹幕ID',
  `vod_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '影片ID',
  `vod_sid` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '播放源ID',
  `vod_nid` smallint(6) unsigned NOT NULL DEFAULT '0' COMMENT '集数ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `user_name` varchar(30) NOT NULL DEFAULT '' COMMENT '用户昵称',
  `danmaku_time` float unsigned NOT NULL DEFAULT '0' COMMENT '弹幕出现的影片时间点(秒)',
  `danmaku_type` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '弹幕类型 0=滚动 1=顶部 2=底部',
  `danmaku_color` varchar(10) NOT NULL DEFAULT '#FFFFFF' COMMENT '弹幕颜色',
  `danmaku_text` varchar(200) NOT NULL DEFAULT '' COMMENT '弹幕内容',
  `danmaku_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'IP',
  `danmaku_send_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发送时间戳',
  `danmaku_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=正常',
  `danmaku_report` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '举报次数',
  PRIMARY KEY (`danmaku_id`),
  KEY `vod_episode` (`vod_id`, `vod_sid`, `vod_nid`),
  KEY `user_id` (`user_id`),
  KEY `danmaku_send_time` (`danmaku_send_time`),
  KEY `danmaku_status` (`danmaku_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='弹幕表';

-- ----------------------------
-- Table structure for mac_live_category
-- ----------------------------
DROP TABLE IF EXISTS `mac_live_category`;
CREATE TABLE `mac_live_category` (
  `cate_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '分类ID',
  `cate_name` varchar(100) NOT NULL DEFAULT '' COMMENT '分类名称',
  `cate_en` varchar(100) NOT NULL DEFAULT '' COMMENT '分类英文名',
  `cate_pic` varchar(1024) NOT NULL DEFAULT '' COMMENT '分类图片',
  `cate_sort` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '排序',
  `cate_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0禁用 1启用',
  `cate_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间',
  `cate_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  PRIMARY KEY (`cate_id`),
  KEY `cate_sort` (`cate_sort`),
  KEY `cate_status` (`cate_status`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='直播分类表';

-- ----------------------------
-- Default data for mac_live_category
-- ----------------------------
INSERT INTO `mac_live_category` (`cate_name`,`cate_en`,`cate_sort`,`cate_status`,`cate_time_add`,`cate_time`) VALUES
('央视频道','cctv',0,1,0,0),
('卫视频道','wstv',1,1,0,0),
('地方频道','local',2,1,0,0),
('港澳台','hktw',3,1,0,0);

-- ----------------------------
-- Table structure for mac_live
-- ----------------------------
DROP TABLE IF EXISTS `mac_live`;
CREATE TABLE `mac_live` (
  `live_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '直播ID',
  `cate_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '分类ID',
  `live_name` varchar(255) NOT NULL DEFAULT '' COMMENT '频道名称',
  `live_sub` varchar(255) NOT NULL DEFAULT '' COMMENT '频道副标题',
  `live_en` varchar(255) NOT NULL DEFAULT '' COMMENT '频道英文名',
  `live_pic` varchar(1024) NOT NULL DEFAULT '' COMMENT '频道图片/LOGO',
  `live_url` text COMMENT '播放地址,多线路用#分隔,格式:清晰度名$地址',
  `live_play_from` varchar(255) NOT NULL DEFAULT 'hls' COMMENT '播放来源/协议 hls/flv/rtmp',
  `live_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0禁用 1启用',
  `live_lock` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '锁定 0否 1是',
  `live_sort` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '排序',
  `live_level` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '推荐等级',
  `live_hits` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '总点击',
  `live_hits_day` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '日点击',
  `live_hits_week` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '周点击',
  `live_hits_month` mediumint(8) unsigned NOT NULL DEFAULT '0' COMMENT '月点击',
  `live_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '添加时间',
  `live_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间',
  `live_time_hits` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最近点击时间',
  `live_blurb` varchar(255) NOT NULL DEFAULT '' COMMENT '简要描述',
  `live_content` text COMMENT '频道介绍',
  PRIMARY KEY (`live_id`),
  KEY `cate_id` (`cate_id`),
  KEY `live_name` (`live_name`(100)),
  KEY `live_status` (`live_status`),
  KEY `live_sort` (`live_sort`),
  KEY `live_level` (`live_level`),
  KEY `live_hits` (`live_hits`),
  KEY `live_time` (`live_time`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='直播频道表';

-- ----------------------------
-- Default data for mac_live (CCTV 默认信号源,管理员可在后台调整)
-- ----------------------------
INSERT INTO `mac_live` (`cate_id`,`live_name`,`live_en`,`live_url`,`live_play_from`,`live_status`,`live_sort`,`live_time_add`,`live_time`,`live_blurb`) VALUES
(1,'CCTV-1 综合','cctv1','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv1hd.m3u8','hls',1,120,0,0,'CCTV-1 综合频道 中央电视台官方直播'),
(1,'CCTV-2 财经','cctv2','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv2hd.m3u8','hls',1,119,0,0,'CCTV-2 财经频道 中央电视台官方直播'),
(1,'CCTV-3 综艺','cctv3','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv3hd.m3u8','hls',1,118,0,0,'CCTV-3 综艺频道 中央电视台官方直播'),
(1,'CCTV-4 中文国际','cctv4','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv4hd.m3u8','hls',1,117,0,0,'CCTV-4 中文国际频道 中央电视台官方直播'),
(1,'CCTV-5 体育','cctv5','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv5hd.m3u8','hls',1,116,0,0,'CCTV-5 体育频道 中央电视台官方直播'),
(1,'CCTV-5+ 体育赛事','cctv5p','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv5phd.m3u8','hls',1,115,0,0,'CCTV-5+ 体育赛事频道 中央电视台官方直播'),
(1,'CCTV-6 电影','cctv6','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv6hd.m3u8','hls',1,114,0,0,'CCTV-6 电影频道 中央电视台官方直播'),
(1,'CCTV-7 国防军事','cctv7','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv7hd.m3u8','hls',1,113,0,0,'CCTV-7 国防军事频道 中央电视台官方直播'),
(1,'CCTV-8 电视剧','cctv8','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv8hd.m3u8','hls',1,112,0,0,'CCTV-8 电视剧频道 中央电视台官方直播'),
(1,'CCTV-9 纪录','cctv9','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv9hd.m3u8','hls',1,111,0,0,'CCTV-9 纪录频道 中央电视台官方直播'),
(1,'CCTV-10 科教','cctv10','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv10hd.m3u8','hls',1,110,0,0,'CCTV-10 科教频道 中央电视台官方直播'),
(1,'CCTV-11 戏曲','cctv11','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv11hd.m3u8','hls',1,109,0,0,'CCTV-11 戏曲频道 中央电视台官方直播'),
(1,'CCTV-12 社会与法','cctv12','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv12hd.m3u8','hls',1,108,0,0,'CCTV-12 社会与法频道 中央电视台官方直播'),
(1,'CCTV-13 新闻','cctv13','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv13hd.m3u8','hls',1,107,0,0,'CCTV-13 新闻频道 中央电视台官方直播'),
(1,'CCTV-14 少儿','cctv14','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv14hd.m3u8','hls',1,106,0,0,'CCTV-14 少儿频道 中央电视台官方直播'),
(1,'CCTV-15 音乐','cctv15','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv15hd.m3u8','hls',1,105,0,0,'CCTV-15 音乐频道 中央电视台官方直播'),
(1,'CCTV-17 农业农村','cctv17','HD$https://pili-live-hls.cntv.myqcloud.com/live/cctv17hd.m3u8','hls',1,104,0,0,'CCTV-17 农业农村频道 中央电视台官方直播');

-- ----------------------------
-- Table structure for mac_user_follow
-- ----------------------------
DROP TABLE IF EXISTS `mac_user_follow`;
CREATE TABLE `mac_user_follow` (
  `follow_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '关注ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关注者(发起关注的用户)',
  `follow_uid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '被关注者',
  `follow_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=已取消 1=正常',
  `follow_mutual` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否互关 0=否 1=是',
  `follow_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关注时间',
  PRIMARY KEY (`follow_id`),
  UNIQUE KEY `uk_user_follow` (`user_id`,`follow_uid`),
  KEY `follow_uid` (`follow_uid`),
  KEY `follow_status` (`follow_status`),
  KEY `follow_time` (`follow_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户关注关系表';

-- ----------------------------
-- Table structure for mac_share_log
-- ----------------------------
DROP TABLE IF EXISTS `mac_share_log`;
CREATE TABLE `mac_share_log` (
  `share_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '分享ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '用户ID',
  `share_mid` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '内容模块 1=vod 2=art 3=topic 8=actor 12=manga',
  `share_rid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `share_platform` varchar(30) NOT NULL DEFAULT '' COMMENT '分享平台(weixin/qq/weibo/douyin/bilibili等)',
  `share_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'IP',
  `share_day` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '分享日期(Ymd,用于按天去重)',
  `share_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '分享时间',
  PRIMARY KEY (`share_id`),
  UNIQUE KEY `uk_user_content_day` (`user_id`,`share_mid`,`share_rid`,`share_day`),
  KEY `share_mid_rid` (`share_mid`,`share_rid`),
  KEY `share_time` (`share_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='内容分享日志表';

-- ----------------------------
-- Table structure for mac_dynamics
-- ----------------------------
DROP TABLE IF EXISTS `mac_dynamics`;
CREATE TABLE `mac_dynamics` (
  `dynamics_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '动态ID',
  `user_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '行为人(产生动态的用户)',
  `dynamics_type` varchar(20) NOT NULL DEFAULT '' COMMENT '动态类型 fav/comment/reply/follow/share/danmaku/chat',
  `dyn_mid` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '关联内容模块(1=vod 2=art 等,跟随/私信类为0)',
  `dyn_rid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关联内容ID',
  `dyn_pid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '关联父ID(如回复的评论ID)',
  `dyn_text` varchar(500) NOT NULL DEFAULT '' COMMENT '动态摘要文本',
  `dyn_extra` varchar(500) NOT NULL DEFAULT '' COMMENT '扩展JSON',
  `dyn_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '动态时间',
  PRIMARY KEY (`dynamics_id`),
  KEY `idx_user_time` (`user_id`,`dyn_time`),
  KEY `dynamics_type` (`dynamics_type`),
  KEY `dyn_mid_rid` (`dyn_mid`,`dyn_rid`),
  KEY `dyn_time` (`dyn_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户动态事件表';

-- ----------------------------
-- Table structure for mac_user_pm
-- ----------------------------
DROP TABLE IF EXISTS `mac_user_pm`;
CREATE TABLE `mac_user_pm` (
  `pm_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '私信ID',
  `from_uid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发信人',
  `to_uid` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '收信人',
  `pm_content` varchar(500) NOT NULL DEFAULT '' COMMENT '私信内容',
  `pm_ip` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'IP',
  `pm_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '发送时间',
  `pm_read` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '是否已读 0=未读 1=已读',
  `pm_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '状态 0=禁用 1=正常',
  PRIMARY KEY (`pm_id`),
  KEY `idx_to_read_time` (`to_uid`,`pm_read`,`pm_time`),
  KEY `from_uid` (`from_uid`),
  KEY `pm_time` (`pm_time`),
  KEY `pm_status` (`pm_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='用户私信表';

-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_metric_min
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_metric_min`;
CREATE TABLE `mac_monitor_metric_min` (
  `metric_key` varchar(64) NOT NULL COMMENT '指标键，含维度：sys.cpu.pct / sys.disk.used_pct|/ / http.lat.b3',
  `stat_min` int(10) unsigned NOT NULL COMMENT '分钟起点 UNIX（floor(ts/60)*60）',
  `metric_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '1=gauge 2=counter',
  `metric_value` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '指标值',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '写入时间 UNIX',
  PRIMARY KEY (`metric_key`,`stat_min`),
  KEY `idx_min` (`stat_min`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-分钟级时序指标';


-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_metric_hour
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_metric_hour`;
CREATE TABLE `mac_monitor_metric_hour` (
  `metric_key` varchar(64) NOT NULL COMMENT '指标键',
  `stat_hour` int(10) unsigned NOT NULL COMMENT '整点起点 UNIX',
  `metric_type` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '1=gauge 2=counter',
  `val_avg` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '该小时均值',
  `val_max` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '该小时峰值',
  `val_min` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '该小时谷值',
  `val_sum` decimal(20,4) NOT NULL DEFAULT '0.0000' COMMENT '该小时总和（counter 用）',
  `sample_cnt` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '该小时实际落库的分钟数（<60 表示 cron 有漏跑）',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '写入时间 UNIX',
  PRIMARY KEY (`metric_key`,`stat_hour`),
  KEY `idx_hour` (`stat_hour`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-小时级时序指标';


-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_state
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_state`;
CREATE TABLE `mac_monitor_state` (
  `state_key` varchar(64) NOT NULL COMMENT '状态键',
  `state_num` bigint(20) NOT NULL DEFAULT '0' COMMENT '数值槽（时间戳/累计值/计数器），用于原子 CAS',
  `state_val` varchar(1024) NOT NULL DEFAULT '' COMMENT '文本槽（JSON）',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '写入时间 UNIX',
  PRIMARY KEY (`state_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-运行期状态（cron 心跳/due-gate/counter 基准/告警 pending）';


-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_alert_rule
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_alert_rule`;
CREATE TABLE `mac_monitor_alert_rule` (
  `rule_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '规则ID',
  `rule_name` varchar(100) NOT NULL DEFAULT '' COMMENT '规则名称',
  `rule_status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '0停用 1启用',
  `rule_source` varchar(16) NOT NULL DEFAULT 'metric' COMMENT '数据源 metric|analytics',
  `rule_metric` varchar(64) NOT NULL DEFAULT '' COMMENT '指标键',
  `rule_agg` varchar(8) NOT NULL DEFAULT 'avg' COMMENT 'avg|max|min|sum|last|p95',
  `rule_window_min` smallint(5) unsigned NOT NULL DEFAULT '5' COMMENT '评估窗口(分钟)',
  `rule_op` varchar(4) NOT NULL DEFAULT 'gt' COMMENT 'gt|gte|lt|lte',
  `rule_threshold` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '阈值',
  `rule_for_min` smallint(5) unsigned NOT NULL DEFAULT '3' COMMENT '持续N分钟才触发',
  `rule_severity` tinyint(1) unsigned NOT NULL DEFAULT '2' COMMENT '1提示 2警告 3严重',
  `rule_silence_min` smallint(5) unsigned NOT NULL DEFAULT '30' COMMENT '同一事件重复通知的最小间隔(分钟)',
  `rule_recover_min` smallint(5) unsigned NOT NULL DEFAULT '3' COMMENT '连续N分钟不满足才判恢复',
  `rule_channels` varchar(255) NOT NULL DEFAULT '' COMMENT '逗号分隔 notify,email,webhook,telegram,dingtalk,wecom,serverchan',
  `rule_detect_mode` varchar(16) NOT NULL DEFAULT 'threshold' COMMENT 'threshold|yoy|mom|zscore|zerodrop',
  `rule_detect_param` varchar(500) NOT NULL DEFAULT '' COMMENT 'JSON 检测参数',
  `rule_time_add` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '创建时间戳',
  `rule_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`rule_id`),
  KEY `idx_status_source` (`rule_status`,`rule_source`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-告警规则';


-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_alert_event
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_alert_event`;
CREATE TABLE `mac_monitor_alert_event` (
  `event_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '事件ID',
  `rule_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '规则ID',
  `rule_name` varchar(100) NOT NULL DEFAULT '' COMMENT '规则名快照，规则删除后历史仍可读',
  `event_metric` varchar(64) NOT NULL DEFAULT '' COMMENT '告警指标',
  `event_severity` tinyint(1) unsigned NOT NULL DEFAULT '2' COMMENT '告警级别',
  `event_status` tinyint(1) unsigned NOT NULL DEFAULT '1' COMMENT '1触发中 2已恢复 3已确认',
  `event_value` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '触发时的实际值',
  `event_baseline` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '基线值(数据异常检测用)',
  `event_threshold` decimal(18,4) NOT NULL DEFAULT '0.0000' COMMENT '告警阈值',
  `event_summary` varchar(500) NOT NULL DEFAULT '' COMMENT '告警摘要',
  `event_fingerprint` char(32) NOT NULL DEFAULT '' COMMENT 'md5(rule_id|metric|dim)',
  `event_start_ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '开始时间戳',
  `event_last_ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '最近一次仍满足条件',
  `event_end_ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '0=活跃中；>0=恢复时间',
  `event_notify_ts` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '上次外发通知时间',
  `event_notify_cnt` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '通知次数',
  `event_notify_result` varchar(500) NOT NULL DEFAULT '' COMMENT '通知结果',
  PRIMARY KEY (`event_id`),
  UNIQUE KEY `uk_active` (`event_fingerprint`,`event_end_ts`),
  KEY `idx_rule_start` (`rule_id`,`event_start_ts`),
  KEY `idx_status_start` (`event_status`,`event_start_ts`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-告警事件';

-- 推荐告警规则种子。默认全部停用（rule_status=0）：
-- 阈值高度依赖具体机器配置，强行默认启用只会制造噪音。
-- 后台提供「一键启用推荐规则」按钮。
INSERT INTO `mac_monitor_alert_rule` (`rule_name`,`rule_status`,`rule_source`,`rule_metric`,`rule_agg`,`rule_window_min`,`rule_op`,`rule_threshold`,`rule_for_min`,`rule_severity`,`rule_silence_min`,`rule_recover_min`,`rule_channels`,`rule_detect_mode`) VALUES
('CPU 持续高负载',0,'metric','sys.cpu.pct','avg',5,'gt',85.0000,5,2,30,3,'notify','threshold'),
('内存即将耗尽',0,'metric','sys.mem.used_pct','avg',5,'gt',90.0000,5,3,30,3,'notify','threshold'),
('磁盘即将写满',0,'metric','sys.disk.used_pct|/','last',1,'gt',90.0000,1,3,60,3,'notify','threshold'),
('5xx 错误突增',0,'metric','http.5xx','sum',5,'gt',20.0000,2,3,15,3,'notify','threshold'),
('P95 延迟劣化',0,'metric','http.lat','p95',10,'gt',2000.0000,5,2,30,3,'notify','threshold'),
('MySQL 连接数过高',0,'metric','db.threads_connected','max',5,'gt',100.0000,3,2,30,3,'notify','threshold'),
('慢查询激增',0,'metric','db.slow_queries','sum',10,'gt',50.0000,5,2,30,3,'notify','threshold'),
('PHP-FPM 队列积压',0,'metric','php.fpm.queue','max',5,'gt',20.0000,3,2,30,3,'notify','threshold');


-- -----------------------------------------------------------------------------
-- Table structure for mac_monitor_abnormal_access
-- 只落库「已达可疑阈值」的 IP：正常 IP 一行都不写。
-- 这是「请求路径零 DB 写入」红线的延伸 —— 也绝不「每 IP 每分钟写一行」。
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `mac_monitor_abnormal_access`;
CREATE TABLE `mac_monitor_abnormal_access` (
  `access_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT COMMENT '记录ID',
  `access_ip` varchar(45) NOT NULL DEFAULT '' COMMENT '来源IP，__overflow 表示超出追踪基数的聚合项',
  `stat_min` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '分钟起点 UNIX',
  `hit_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '该分钟该IP总请求数',
  `err4_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '4xx 次数',
  `err5_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '5xx 次数',
  `scan_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '命中扫描路径特征次数',
  `bad_ua_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT 'UA为空或命中扫描器特征次数',
  `blocked_cnt` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '被防爬虫限流拦截(429)次数',
  `risk_score` tinyint(3) unsigned NOT NULL DEFAULT '0' COMMENT '风险分 0-100',
  `access_level` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '0低 1中 2高',
  `last_ua` varchar(255) NOT NULL DEFAULT '' COMMENT '最后UA',
  `last_path` varchar(255) NOT NULL DEFAULT '' COMMENT '最后访问路径',
  `updated_at` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`access_id`),
  UNIQUE KEY `uk_ip_min` (`access_ip`,`stat_min`),
  KEY `idx_min_level` (`stat_min`,`access_level`),
  KEY `idx_score` (`risk_score`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='监控-异常访问(IP×分钟聚合)';

-- 异常访问的推荐告警规则。同样默认停用。
-- 注意这些规则用的是 sec.* 派生指标 —— 它们由 AbnormalAccessDetector 写回
-- mac_monitor_metric_min，于是完全复用 P2 的规则引擎，一行新的告警逻辑都不用写。
INSERT INTO `mac_monitor_alert_rule` (`rule_name`,`rule_status`,`rule_source`,`rule_metric`,`rule_agg`,`rule_window_min`,`rule_op`,`rule_threshold`,`rule_for_min`,`rule_severity`,`rule_silence_min`,`rule_recover_min`,`rule_channels`,`rule_detect_mode`) VALUES
('CC 攻击嫌疑',0,'metric','sec.cc_max_hits','max',3,'gt',500.0000,0,3,15,3,'notify','threshold'),
('扫描器活动',0,'metric','sec.scan_hits','sum',10,'gt',50.0000,0,2,60,3,'notify','threshold'),
('高危 IP 增多',0,'metric','sec.abnormal_ip_high','max',5,'gt',5.0000,2,2,30,3,'notify','threshold'),
('4xx 错误突增',0,'metric','http.4xx','sum',5,'gt',500.0000,2,2,30,3,'notify','threshold');

-- 运营数据异常检测的推荐规则。同样默认停用。
-- rule_source='analytics' 走 AnalyticsAnomaly 取数与判定，
-- 其余（触发/静默/恢复/通知/熔断/预算）完全复用同一套告警引擎。
INSERT INTO `mac_monitor_alert_rule` (`rule_name`,`rule_status`,`rule_source`,`rule_metric`,`rule_agg`,`rule_window_min`,`rule_op`,`rule_threshold`,`rule_for_min`,`rule_severity`,`rule_silence_min`,`rule_recover_min`,`rule_channels`,`rule_detect_mode`,`rule_detect_param`) VALUES
('订单掉零',0,'analytics','analytics.order_cnt','last',60,'lt',0.0000,0,3,120,60,'notify','zerodrop','{"baseline_days":14,"min_sample":7,"min_abs":3}'),
('充值金额掉零',0,'analytics','analytics.recharge_amount','last',1440,'lt',0.0000,0,3,720,720,'notify','zerodrop','{"baseline_days":14,"min_sample":7,"min_abs":10}'),
('订单量异常下滑',0,'analytics','analytics.order_cnt','last',60,'lt',0.0000,0,2,120,60,'notify','zscore','{"k":3,"baseline_days":14,"min_sample":7,"min_abs":3}'),
('PV 异常暴跌',0,'analytics','analytics.pv','last',60,'lt',0.0000,0,2,120,60,'notify','zscore','{"k":3,"baseline_days":14,"min_sample":7,"min_abs":50}'),
('PV 异常暴涨',0,'analytics','analytics.pv','last',60,'gt',0.0000,0,1,120,60,'notify','zscore','{"k":4,"baseline_days":14,"min_sample":7,"min_abs":50}'),
('UV 异常暴跌',0,'analytics','analytics.uv','last',60,'lt',0.0000,0,2,120,60,'notify','zscore','{"k":3,"baseline_days":14,"min_sample":7,"min_abs":30}'),
('跳出率飙升',0,'analytics','analytics.bounce_rate','last',1440,'gt',0.0000,0,2,720,720,'notify','zscore','{"k":3,"baseline_days":14,"min_sample":7,"min_abs":10}');

-- 内容级多语言：站点默认语言内容存原表（mac_vod/mac_art/...），
-- 其它语言的译文按 (content_type, content_id, lang_code) 一行 JSON 存本表。
CREATE TABLE `mac_content_lang` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `content_type` varchar(20) NOT NULL DEFAULT '' COMMENT 'vod|art|manga|actor|website|live|type|topic|link|task',
  `content_id` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '内容ID',
  `lang_code` varchar(10) NOT NULL DEFAULT '' COMMENT '如 en-us、ja-jp',
  `data` mediumtext COMMENT 'JSON: {vod_name, vod_sub, vod_blurb, vod_content, ...}',
  `status` tinyint(1) unsigned NOT NULL DEFAULT '0' COMMENT '0=机翻未校对 1=已人工校对',
  `source` varchar(10) NOT NULL DEFAULT 'manual' COMMENT 'manual|mt',
  `update_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '更新时间戳',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_item_lang` (`content_type`,`content_id`,`lang_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='内容级多语言';





-- 数据库增量脚本执行记录：php vendor/bin/think upgrade:run 跑一条 app/data/upgrade/*.sql 就写一行，
-- version_hash 用来发现「历史脚本被改过」（改了也不会重跑，doctor 会报 modified）。
CREATE TABLE `mac_db_version` (
  `version_id` int(10) unsigned NOT NULL AUTO_INCREMENT COMMENT '自增ID',
  `version_name` varchar(191) NOT NULL DEFAULT '' COMMENT '增量脚本文件名，不含扩展名',
  `version_hash` char(32) NOT NULL DEFAULT '' COMMENT '脚本内容md5，用于追溯改动',
  `version_stmt` smallint(5) unsigned NOT NULL DEFAULT '0' COMMENT '执行的语句条数',
  `version_cost` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '执行耗时(毫秒)',
  `version_time` int(10) unsigned NOT NULL DEFAULT '0' COMMENT '执行完成时间戳',
  PRIMARY KEY (`version_id`),
  UNIQUE KEY `version_name` (`version_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='数据库增量脚本执行记录';
