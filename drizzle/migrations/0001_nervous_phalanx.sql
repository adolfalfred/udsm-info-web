CREATE TABLE "user-program" (
	"userId" text NOT NULL,
	"programmeId" text NOT NULL,
	"startYear" integer NOT NULL,
	"currentStudyYear" integer NOT NULL,
	CONSTRAINT "user-program_userId_programmeId_pk" PRIMARY KEY("userId","programmeId")
);
--> statement-breakpoint
ALTER TABLE "user" DROP CONSTRAINT "user_programmeId_programme_id_fk";
--> statement-breakpoint
ALTER TABLE "user-program" ADD CONSTRAINT "user-program_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user-program" ADD CONSTRAINT "user-program_programmeId_programme_id_fk" FOREIGN KEY ("programmeId") REFERENCES "public"."programme"("id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "user" DROP COLUMN "programmeId";