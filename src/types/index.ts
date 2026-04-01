export interface Category {
    id: string;
    name: string;
}

export interface Script {
    id: string;
    category_id: string;
    title: string;
}

export interface Expression {
    id: string;
    script_id: string;
    base_exp: string;
    meaning: string;
    match_exp?: string;
}

export interface ScriptLine {
    id: string;
    script_id: string;
    eng_text: string;
    kor_text: string;
}

export interface GroupedData {
    category: Category;
    scriptsWithExp: {
        script: Script;
        expressions: Expression[];
    }[];
}
