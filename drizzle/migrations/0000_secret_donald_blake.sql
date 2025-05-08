CREATE TABLE "account" (
	"userId" text NOT NULL,
	"type" text NOT NULL,
	"provider" text NOT NULL,
	"providerAccountId" text NOT NULL,
	"refresh_token" text,
	"access_token" text,
	"expires_at" integer,
	"token_type" text,
	"scope" text,
	"id_token" text,
	"session_state" text
);
--> statement-breakpoint
CREATE TABLE "authenticator" (
	"credentialID" text NOT NULL,
	"userId" text NOT NULL,
	"providerAccountId" text NOT NULL,
	"credentialPublicKey" text NOT NULL,
	"counter" integer NOT NULL,
	"credentialDeviceType" text NOT NULL,
	"credentialBackedUp" boolean NOT NULL,
	"transports" text,
	CONSTRAINT "authenticator_credentialID_unique" UNIQUE("credentialID")
);
--> statement-breakpoint
CREATE TABLE "category" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(20),
	"image" json,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "category_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "college" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" varchar(10) NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "college_name_unique" UNIQUE("name"),
	CONSTRAINT "college_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "department" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" varchar(10) NOT NULL,
	"collegeId" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "event-categories" (
	"eventId" text NOT NULL,
	"categoryId" integer NOT NULL,
	CONSTRAINT "event-categories_eventId_categoryId_pk" PRIMARY KEY("eventId","categoryId")
);
--> statement-breakpoint
CREATE TABLE "event" (
	"id" text PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"content" text,
	"media" jsonb,
	"organizers" jsonb,
	"location" varchar(255),
	"date" timestamp,
	"startTime" varchar(10),
	"endTime" varchar(10),
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "feedback-type" (
	"id" varchar PRIMARY KEY NOT NULL,
	CONSTRAINT "feedback-type_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE "feedback" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"userId" text NOT NULL,
	"typeId" varchar(255) NOT NULL,
	"status" varchar(255) DEFAULT 'submitted' NOT NULL,
	"reviewDate" timestamp,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "post-category" (
	"postId" text NOT NULL,
	"categoryId" integer NOT NULL,
	CONSTRAINT "post-category_postId_categoryId_pk" PRIMARY KEY("postId","categoryId")
);
--> statement-breakpoint
CREATE TABLE "post-colleges" (
	"postId" text NOT NULL,
	"collegeId" text NOT NULL,
	CONSTRAINT "post-colleges_postId_collegeId_pk" PRIMARY KEY("postId","collegeId")
);
--> statement-breakpoint
CREATE TABLE "post-departments" (
	"postId" text NOT NULL,
	"departmentId" text NOT NULL,
	CONSTRAINT "post-departments_postId_departmentId_pk" PRIMARY KEY("postId","departmentId")
);
--> statement-breakpoint
CREATE TABLE "post-programmes" (
	"postId" text NOT NULL,
	"programmeId" text NOT NULL,
	CONSTRAINT "post-programmes_postId_programmeId_pk" PRIMARY KEY("postId","programmeId")
);
--> statement-breakpoint
CREATE TABLE "post-units" (
	"postId" text NOT NULL,
	"unitId" text NOT NULL,
	CONSTRAINT "post-units_postId_unitId_pk" PRIMARY KEY("postId","unitId")
);
--> statement-breakpoint
CREATE TABLE "post" (
	"id" text PRIMARY KEY NOT NULL,
	"media" jsonb,
	"type" varchar(20) NOT NULL,
	"title" text,
	"content" text,
	"availability" boolean DEFAULT true NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "programme" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" varchar(10) NOT NULL,
	"years" integer NOT NULL,
	"departmentId" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "role" (
	"name" text PRIMARY KEY NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "role_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"sessionToken" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"expires" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "unit-leader" (
	"userId" text NOT NULL,
	"unitId" text NOT NULL,
	CONSTRAINT "unit-leader_userId_unitId_pk" PRIMARY KEY("userId","unitId")
);
--> statement-breakpoint
CREATE TABLE "unit-user" (
	"userId" text NOT NULL,
	"unitId" text NOT NULL,
	CONSTRAINT "unit-user_userId_unitId_pk" PRIMARY KEY("userId","unitId")
);
--> statement-breakpoint
CREATE TABLE "unit" (
	"id" text PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user-role" (
	"userId" text NOT NULL,
	"roleId" text NOT NULL,
	CONSTRAINT "user-role_roleId_userId_pk" PRIMARY KEY("roleId","userId")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text,
	"regNo" varchar(20),
	"email" text,
	"phone" varchar(20),
	"emailVerified" timestamp,
	"image" text,
	"password" text,
	"programmeId" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_regNo_unique" UNIQUE("regNo"),
	CONSTRAINT "user_email_unique" UNIQUE("email"),
	CONSTRAINT "user_phone_unique" UNIQUE("phone")
);
--> statement-breakpoint
CREATE TABLE "verificationToken" (
	"identifier" text NOT NULL,
	"token" text NOT NULL,
	"expires" timestamp NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "authenticator" ADD CONSTRAINT "authenticator_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "department" ADD CONSTRAINT "department_collegeId_college_id_fk" FOREIGN KEY ("collegeId") REFERENCES "public"."college"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "event-categories" ADD CONSTRAINT "event-categories_eventId_event_id_fk" FOREIGN KEY ("eventId") REFERENCES "public"."event"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "event-categories" ADD CONSTRAINT "event-categories_categoryId_category_id_fk" FOREIGN KEY ("categoryId") REFERENCES "public"."category"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_typeId_feedback-type_id_fk" FOREIGN KEY ("typeId") REFERENCES "public"."feedback-type"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-category" ADD CONSTRAINT "post-category_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-category" ADD CONSTRAINT "post-category_categoryId_category_id_fk" FOREIGN KEY ("categoryId") REFERENCES "public"."category"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-colleges" ADD CONSTRAINT "post-colleges_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-colleges" ADD CONSTRAINT "post-colleges_collegeId_college_id_fk" FOREIGN KEY ("collegeId") REFERENCES "public"."college"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-departments" ADD CONSTRAINT "post-departments_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-departments" ADD CONSTRAINT "post-departments_departmentId_department_id_fk" FOREIGN KEY ("departmentId") REFERENCES "public"."department"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-programmes" ADD CONSTRAINT "post-programmes_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-programmes" ADD CONSTRAINT "post-programmes_programmeId_programme_id_fk" FOREIGN KEY ("programmeId") REFERENCES "public"."programme"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-units" ADD CONSTRAINT "post-units_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "post-units" ADD CONSTRAINT "post-units_unitId_unit_id_fk" FOREIGN KEY ("unitId") REFERENCES "public"."unit"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "programme" ADD CONSTRAINT "programme_departmentId_department_id_fk" FOREIGN KEY ("departmentId") REFERENCES "public"."department"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "unit-leader" ADD CONSTRAINT "unit-leader_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "unit-leader" ADD CONSTRAINT "unit-leader_unitId_unit_id_fk" FOREIGN KEY ("unitId") REFERENCES "public"."unit"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "unit-user" ADD CONSTRAINT "unit-user_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "unit-user" ADD CONSTRAINT "unit-user_unitId_unit_id_fk" FOREIGN KEY ("unitId") REFERENCES "public"."unit"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user-role" ADD CONSTRAINT "user-role_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user-role" ADD CONSTRAINT "user-role_roleId_role_name_fk" FOREIGN KEY ("roleId") REFERENCES "public"."role"("name") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_programmeId_programme_id_fk" FOREIGN KEY ("programmeId") REFERENCES "public"."programme"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
CREATE UNIQUE INDEX "userEmailIndex" ON "user" USING btree ("email");--> statement-breakpoint
CREATE UNIQUE INDEX "userRegNoIndex" ON "user" USING btree ("regNo");--> statement-breakpoint
CREATE UNIQUE INDEX "userPhone" ON "user" USING btree ("phone");