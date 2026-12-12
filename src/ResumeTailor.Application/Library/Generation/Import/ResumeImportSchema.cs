using ResumeTailor.Domain.Profile;
using System.Text.Json;

namespace ResumeTailor.Application.Library.Generation.Import;


public static class ResumeImportSchema
{
    public const string Name = "resume_import";

    private static string ExperienceTypes =>
        SerializeEnumValues<ExperienceType>();

    private static string EducationTypes =>
        SerializeEnumValues<EducationType>();

    public static string Schema => $$"""
        {
          "type": "object",
          "properties": {
            "header": {
              "type": "object",
              "properties": {
                "email": {
                  "type": ["string", "null"]
                },
                "phoneNumber": {
                  "type": ["string", "null"]
                },
                "displayName": {
                  "type": ["string", "null"]
                },
                "location": {
                  "type": ["string", "null"]
                },
                "title": {
                  "type": ["string", "null"]
                },
                "personalLinks": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "displayName": {
                        "type": ["string", "null"]
                      },
                      "url": {
                        "type": ["string", "null"]
                      }
                    },
                    "required": [
                      "displayName",
                      "url"
                    ],
                    "additionalProperties": false
                  }
                }
              },
              "required": [
                "email",
                "phoneNumber",
                "displayName",
                "location",
                "title",
                "personalLinks"
              ],
              "additionalProperties": false
            },
            "summary": {
              "type": ["string", "null"]
            },
            "skills": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "category": {
                    "type": ["string", "null"]
                  },
                  "skills": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  }
                },
                "required": [
                  "category",
                  "skills"
                ],
                "additionalProperties": false
              }
            },
            "experiences": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": {{ExperienceTypes}}
                  },
                  "organization": {
                    "type": ["string", "null"]
                  },
                  "title": {
                    "type": ["string", "null"]
                  },
                  "location": {
                    "type": ["string", "null"]
                  },
                  "startDate": {
                    "type": ["string", "null"]
                  },
                  "endDate": {
                    "type": ["string", "null"]
                  },
                  "summary": {
                    "type": ["string", "null"]
                  },
                  "bullets": {
                    "type": "array",
                    "items": {
                      "type": "string"
                    }
                  }
                },
                "required": [
                  "type",
                  "organization",
                  "title",
                  "location",
                  "startDate",
                  "endDate",
                  "summary",
                  "bullets"
                ],
                "additionalProperties": false
              }
            },
            "educations": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "type": {
                    "type": "string",
                    "enum": {{EducationTypes}}
                  },
                  "institutionName": {
                    "type": ["string", "null"]
                  },
                  "qualification": {
                    "type": ["string", "null"]
                  },
                  "fieldOfStudy": {
                    "type": ["string", "null"]
                  },
                  "gpa": {
                    "type": ["number", "null"]
                  },
                  "location": {
                    "type": ["string", "null"]
                  },
                  "started": {
                    "type": ["string", "null"]
                  },
                  "ended": {
                    "type": ["string", "null"]
                  }
                },
                "required": [
                  "type",
                  "institutionName",
                  "qualification",
                  "fieldOfStudy",
                  "gpa",
                  "location",
                  "started",
                  "ended"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "header",
            "summary",
            "skills",
            "experiences",
            "educations"
          ],
          "additionalProperties": false
        }
        """;

    private static string SerializeEnumValues<T>()
        where T : struct, Enum
    {
        var values = Enum.GetNames<T>()
            .Select(name =>
                JsonNamingPolicy.CamelCase.ConvertName(name));

        return JsonSerializer.Serialize(values);
    }
}

