CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL,
	"name" varchar(256) NOT NULL,
	"age" integer NOT NULL,
	CONSTRAINT "users_name_unique" UNIQUE("name")
);
