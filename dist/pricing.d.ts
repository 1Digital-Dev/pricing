export declare const PRICING: {
    readonly plans: {
        readonly essentials: {
            readonly price_mo: 89;
            readonly price_yr: 960;
            readonly hosted: true;
            readonly bandwidth_gb: 10;
            readonly ai_credits: 100;
            readonly seats: 1;
            readonly domains: 1;
            readonly change_sla_days: 4;
            readonly support_response: "1 business day";
            readonly strategy_hours_mo: 0;
            readonly posture: "guided";
            readonly sla: false;
            readonly max_cms_pages: number | null;
        };
        readonly managed: {
            readonly price_mo: 199;
            readonly price_yr: 2148;
            readonly hosted: true;
            readonly bandwidth_gb: 25;
            readonly ai_credits: 400;
            readonly seats: 2;
            readonly domains: 1;
            readonly change_sla_days: 2;
            readonly support_response: "8 business hours";
            readonly strategy_hours_mo: 1;
            readonly posture: "accompanied";
            readonly sla: true;
            readonly max_cms_pages: number | null;
        };
        readonly white_glove: {
            readonly price_mo: 449;
            readonly price_yr: 4848;
            readonly hosted: true;
            readonly bandwidth_gb: 100;
            readonly ai_credits: 1200;
            readonly seats: 4;
            readonly domains: 3;
            readonly change_sla_days: 1;
            readonly support_response: "4 business hours";
            readonly strategy_hours_mo: 1;
            readonly posture: "led";
            readonly sla: true;
            readonly max_cms_pages: number | null;
        };
    };
    readonly ai_visibility: {
        readonly essentials: {
            readonly prompts_tracked: 0;
            readonly runs_per_month: 0;
            readonly cadence: "monthly";
        };
        readonly managed: {
            readonly prompts_tracked: 0;
            readonly runs_per_month: 0;
            readonly cadence: "monthly";
        };
        readonly white_glove: {
            readonly prompts_tracked: 30;
            readonly runs_per_month: 1;
            readonly cadence: "monthly";
        };
        readonly global_cost_ceiling_usd_default: 500;
        readonly engines: readonly ["chatgpt", "claude", "perplexity", "gemini"];
    };
    readonly overage: {
        readonly bandwidth_per_gb: 0.5;
        readonly ai_credit: 0.1;
        readonly extra_seat_mo: 15;
        readonly reactivation_fee: 250;
        readonly cms_page_mo: 0;
        readonly cms_page_hard_cap: 75;
    };
    readonly extra_user_offers: {
        readonly managed: {
            readonly price_mo: 29;
            readonly max_extra: 5;
        };
        readonly white_glove: {
            readonly price_mo: 15;
            readonly max_extra: 25;
        };
    };
    readonly thresholds: {
        readonly warn: 0.8;
        readonly soft_cap: 1;
        readonly hard_cap: 1.5;
    };
    readonly fair_use: {
        readonly max_pages: 500;
        readonly max_storage_gb: 25;
        readonly max_deploys_day: 50;
        readonly blog_posts_note: "Unlimited blog posts on all plans, subject to plan storage allowance. Blog posts never count toward the CMS page limit.";
    };
    readonly sla: {
        readonly target: 0.999;
        readonly credits: readonly [{
            readonly min: 0.99;
            readonly max: 0.999;
            readonly credit: 0.05;
        }, {
            readonly min: 0.95;
            readonly max: 0.99;
            readonly credit: 0.1;
        }, {
            readonly min: 0;
            readonly max: 0.95;
            readonly credit: 0.25;
        }];
        readonly cap: 0.3;
        readonly claim_window_days: 30;
    };
    readonly ai_credit_schedule: {
        readonly blog_draft: 10;
        readonly meta_rewrite: 2;
        readonly alt_tags_batch10: 2;
        readonly content_rewrite: 10;
        readonly content_audit: 25;
        readonly brand_voice_train: 20;
        readonly redirect_sweep: 10;
    };
    readonly ai_credit_units: {
        readonly blog_draft_words: 500;
    };
    readonly billing: {
        readonly dunning_retries: 3;
        readonly dunning_window_days: 7;
        readonly suspend_day: 10;
        readonly terminate_day: 70;
        readonly suspension_hold_days: 60;
        readonly data_retention_days: 30;
        readonly annual_renewal_notice_days: 30;
        readonly annual_discount_pct: 10;
        readonly price_change_notice_days: 30;
        readonly offboarding_days: 14;
    };
    readonly enforcement: {
        readonly drift_alert_pct: 0.1;
        readonly reprice_after_over_cycles: 2;
        readonly usage_retention_months: 13;
    };
    readonly audit_log_retention: {
        readonly essentials_days: 30;
        readonly managed_days: 365;
        readonly white_glove_days: null;
    };
    readonly annual_prepay_build: {
        readonly essentials: {
            readonly pages: 3;
            readonly retail_usd: 1500;
        };
        readonly managed: {
            readonly pages: 7;
            readonly retail_usd: 3500;
        };
        readonly white_glove: {
            readonly pages: 12;
            readonly retail_usd: 7500;
        };
    };
    readonly features: {
        readonly enhanced_skills: {
            readonly plans: readonly ["white_glove"];
            readonly label: "AI-Powered SEO Automation";
            readonly description: "Auto-fix SEO audit issues, generate JSON-LD schema from page content, and run AI-driven internal linking sweeps — directly from your dashboard.";
            readonly credit_note: "Each automated action draws from your monthly AI credit allowance. Premium includes 1,200 credits/month.";
            readonly capabilities: readonly ["SEO Audit AI Fix — auto-remediate audit findings in one click", "Schema Generator — AI-generated JSON-LD structured data from your content", "Internal Linking AI Sweep — automated internal link building across your site"];
        };
    };
    readonly legal: {
        readonly governing_law: "State of Florida, USA";
        readonly support_timezone: "America/New_York";
        readonly versions: {
            readonly terms: "1.1";
            readonly aup: "1.0";
            readonly fair_use: "1.1";
            readonly sla: "1.0";
            readonly privacy: "1.0";
        };
    };
};
export type PlanKey = keyof typeof PRICING.plans;
//# sourceMappingURL=pricing.d.ts.map