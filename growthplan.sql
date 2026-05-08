/*
 Navicat Premium Dump SQL

 Source Server         : root
 Source Server Type    : MySQL
 Source Server Version : 50726 (5.7.26)
 Source Host           : localhost:3306
 Source Schema         : growthplan

 Target Server Type    : MySQL
 Target Server Version : 50726 (5.7.26)
 File Encoding         : 65001

 Date: 15/04/2026 19:15:46
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for analysis_report
-- ----------------------------
DROP TABLE IF EXISTS `analysis_report`;
CREATE TABLE `analysis_report`  (
  `id` bigint(20) NOT NULL COMMENT 'ai成长评估报告表id',
  `user_id` bigint(20) NOT NULL COMMENT '所属用户id',
  `report_type` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '报告类型 (简历诊断/学业规划/面试复盘)',
  `report_content` json NOT NULL COMMENT 'AI生成的报告内容',
  `generated_at` datetime NOT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT '生成时间',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_report_user`(`user_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for chat_message
-- ----------------------------
DROP TABLE IF EXISTS `chat_message`;
CREATE TABLE `chat_message`  (
  `id` bigint(20) NOT NULL COMMENT 'AI对话信息记录表id',
  `session_id` varchar(64) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '关联会话id',
  `role` varchar(10) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '发送方',
  `content` json NOT NULL COMMENT '内容消息',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_message_session`(`session_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for chat_session
-- ----------------------------
DROP TABLE IF EXISTS `chat_session`;
CREATE TABLE `chat_session`  (
  `id` varchar(64) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '会话 ID',
  `user_id` bigint(20) NOT NULL COMMENT '归属用户',
  `session_title` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '会话主题',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_session_user`(`user_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for growth_goal
-- ----------------------------
DROP TABLE IF EXISTS `growth_goal`;
CREATE TABLE `growth_goal`  (
  `id` bigint(20) NOT NULL COMMENT '成长目标id',
  `user_id` bigint(20) NOT NULL COMMENT '所属用户id',
  `goal_type` varchar(20) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '目标类型：学业或职业',
  `title` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '目标标题 (如：考取PMP证书、成为架构师)',
  `deadline` date NOT NULL COMMENT '目标完成期限',
  `status` tinyint(4) NOT NULL COMMENT '状态 (0-进行中, 1-已完成, 2-搁置)',
  `description` json NULL COMMENT '目标具体要求及其描述',
  `create_at` datetime NOT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT '创建目标的时间',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_goal_user`(`user_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for plan_task
-- ----------------------------
DROP TABLE IF EXISTS `plan_task`;
CREATE TABLE `plan_task`  (
  `id` bigint(20) NOT NULL COMMENT '任务规划表（ai可参与生成）的id',
  `goal_id` bigint(20) NOT NULL COMMENT '所属的目标id',
  `task_name` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '任务的名称',
  `status` tinyint(4) NOT NULL COMMENT '状态(待办/进行中/完成)',
  `duration` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '任务完成需要的时间',
  `duration_fact` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL COMMENT '任务完成实际花费的时间',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_task_goal`(`goal_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user`  (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '用户唯一id',
  `avatar` longtext CHARACTER SET utf8 COLLATE utf8_general_ci NULL COMMENT '用户头像',
  `username` varchar(8) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户昵称，最长为8个字符',
  `account` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户登陆账号',
  `password` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '经过 bcrypt 哈希处理的密码',
  `created_at` datetime NOT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT '账号创建时间',
  `role` varchar(20) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户类型，分为普通用户、管理员',
  `frequency_free` int(11) NOT NULL COMMENT '该用户每日能免费使用ai成长评估的次数',
  `frequency_cost` int(11) NOT NULL COMMENT '用户通过付费后获得的每日使用ai成长评估的次数',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = MyISAM AUTO_INCREMENT = 1 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for user_profile
-- ----------------------------
DROP TABLE IF EXISTS `user_profile`;
CREATE TABLE `user_profile`  (
  `id` bigint(20) NOT NULL COMMENT '用户成长画像表id',
  `user_id` bigint(20) NOT NULL COMMENT '关联用户id',
  `current_stage` varchar(50) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '当前阶段，分为：大三、大四、研究生、职场新人',
  `major` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '所学专业/职业',
  `target_career` varchar(100) CHARACTER SET utf8 COLLATE utf8_general_ci NOT NULL COMMENT '用户目标职业方向',
  `skill` json NOT NULL COMMENT '用户当前的技能标签',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_profile_user`(`user_id`) USING BTREE
) ENGINE = MyISAM CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

SET FOREIGN_KEY_CHECKS = 1;
