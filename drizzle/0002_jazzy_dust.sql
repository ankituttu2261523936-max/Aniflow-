CREATE TABLE `agent_scan_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`trigger` enum('scheduled','manual') NOT NULL,
	`status` enum('running','completed','failed','skipped') NOT NULL,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`endedAt` timestamp,
	`durationMs` int,
	`sourcesChecked` int NOT NULL DEFAULT 0,
	`newAnime` int NOT NULL DEFAULT 0,
	`updatedAnime` int NOT NULL DEFAULT 0,
	`newEpisodes` int NOT NULL DEFAULT 0,
	`duplicateRecords` int NOT NULL DEFAULT 0,
	`moderationQueued` int NOT NULL DEFAULT 0,
	`reportJson` text,
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agent_scan_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `agent_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`key` varchar(64) NOT NULL,
	`value` text NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agent_settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `agent_settings_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `anime_collections` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int NOT NULL,
	`officialSourceId` int,
	`expectedEpisodeCount` int NOT NULL DEFAULT 0,
	`verifiedHindiEpisodeCount` int NOT NULL DEFAULT 0,
	`collectionStatus` enum('complete','incomplete','hindi_pending','license_pending') NOT NULL DEFAULT 'license_pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `anime_collections_id` PRIMARY KEY(`id`),
	CONSTRAINT `anime_collections_animeId_unique` UNIQUE(`animeId`)
);
--> statement-breakpoint
CREATE TABLE `anime_sources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`providerName` varchar(120) NOT NULL,
	`providerKey` varchar(120) NOT NULL,
	`apiBaseUrl` text,
	`enabled` boolean NOT NULL DEFAULT false,
	`authorizedFeed` boolean NOT NULL DEFAULT false,
	`lastCheckedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `anime_sources_id` PRIMARY KEY(`id`),
	CONSTRAINT `anime_sources_providerKey_unique` UNIQUE(`providerKey`)
);
--> statement-breakpoint
CREATE TABLE `discovered_anime` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceId` int NOT NULL,
	`externalId` varchar(180) NOT NULL,
	`normalizedTitle` varchar(180) NOT NULL,
	`title` varchar(180) NOT NULL,
	`metadataJson` text,
	`linkedAnimeId` int,
	`discoveryStatus` enum('new','matched','blocked','processed') NOT NULL DEFAULT 'new',
	`discoveredAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `discovered_anime_id` PRIMARY KEY(`id`),
	CONSTRAINT `discovered_anime_source_external` UNIQUE(`sourceId`,`externalId`)
);
--> statement-breakpoint
CREATE TABLE `discovered_episodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceId` int NOT NULL,
	`externalId` varchar(180) NOT NULL,
	`discoveredAnimeId` int,
	`linkedEpisodeId` int,
	`seasonNumber` int NOT NULL,
	`episodeNumber` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`hindiAudioStatus` enum('hindi_verified','hindi_verification_required','hindi_unavailable','hindi_rejected') NOT NULL DEFAULT 'hindi_verification_required',
	`importStatus` enum('not_requested','queued','in_progress','imported','failed','blocked') NOT NULL DEFAULT 'not_requested',
	`discoveredAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `discovered_episodes_id` PRIMARY KEY(`id`),
	CONSTRAINT `discovered_episode_source_external` UNIQUE(`sourceId`,`externalId`)
);
--> statement-breakpoint
CREATE TABLE `license_verifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int,
	`episodeId` int,
	`sourceId` int NOT NULL,
	`status` enum('license_verified','license_verification_required','license_rejected','license_expired') NOT NULL DEFAULT 'license_verification_required',
	`evidenceUrl` text,
	`ownerName` varchar(180),
	`territoriesJson` text,
	`restrictionsJson` text,
	`expiresAt` timestamp,
	`verifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `license_verifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `media_import_jobs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceId` int NOT NULL,
	`episodeId` int,
	`discoveredEpisodeId` int,
	`authorizedMediaUrl` text,
	`status` enum('queued','in_progress','imported','failed','blocked') NOT NULL DEFAULT 'queued',
	`attempts` int NOT NULL DEFAULT 0,
	`lastError` text,
	`startedAt` timestamp,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `media_import_jobs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `moderation_records` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int,
	`episodeId` int,
	`discoveredEpisodeId` int,
	`licenseStatus` varchar(48) NOT NULL,
	`hindiStatus` varchar(48) NOT NULL,
	`sourceAuthorized` boolean NOT NULL DEFAULT false,
	`metadataValid` boolean NOT NULL DEFAULT false,
	`mediaAvailable` boolean NOT NULL DEFAULT false,
	`moderationStatus` enum('needs_review','approved','rejected','published') NOT NULL DEFAULT 'needs_review',
	`reason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `moderation_records_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `discovered_anime_normalized_title` ON `discovered_anime` (`normalizedTitle`);--> statement-breakpoint
CREATE INDEX `discovered_episode_key` ON `discovered_episodes` (`discoveredAnimeId`,`seasonNumber`,`episodeNumber`);