CREATE TABLE `analytics_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventType` varchar(64) NOT NULL,
	`userId` int,
	`animeId` int,
	`episodeId` int,
	`metadataJson` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `analytics_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `anime` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(140) NOT NULL,
	`title` varchar(180) NOT NULL,
	`synopsis` text,
	`genre` varchar(80),
	`year` int,
	`rating` varchar(12),
	`posterUrl` text,
	`bannerUrl` text,
	`isHindiDubbed` boolean NOT NULL DEFAULT false,
	`isPublished` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `anime_id` PRIMARY KEY(`id`),
	CONSTRAINT `anime_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `banners` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int,
	`headline` varchar(180),
	`imageUrl` text NOT NULL,
	`ctaLabel` varchar(80),
	`sortOrder` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `banners_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `episodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`seasonId` int NOT NULL,
	`episodeNumber` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`description` text,
	`durationSeconds` int,
	`mp4Url` text,
	`hlsUrl` text,
	`subtitleUrl` text,
	`audioTracksJson` text,
	`downloadAllowed` boolean NOT NULL DEFAULT false,
	`scheduledAt` timestamp,
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `episodes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `live_streams` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(180) NOT NULL,
	`description` text,
	`streamUrl` text,
	`embedProvider` varchar(32),
	`status` enum('scheduled','live','ended') NOT NULL DEFAULT 'scheduled',
	`startsAt` timestamp,
	`endsAt` timestamp,
	`isAuthorized` boolean NOT NULL DEFAULT false,
	`viewerCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `live_streams_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `seasons` (
	`id` int AUTO_INCREMENT NOT NULL,
	`animeId` int NOT NULL,
	`seasonNumber` int NOT NULL,
	`title` varchar(160),
	`episodeCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `seasons_id` PRIMARY KEY(`id`)
);
